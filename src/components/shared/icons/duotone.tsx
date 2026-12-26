'use client'

import { useEffect, useRef } from 'react';
import { useVisualMode } from '@/lib/visualMode';
import './duotone.css';
import './actions.css';

type DuotoneIconProps = {
    children: React.ReactNode,
    className?: string,
    size?: number,
    strokeWidth?: number,
}

type ShapeProps = {
    d: string,
    className?: string,
}

const TONE_OFFSET = 'translate(1.1 1.1)';

const PIXEL_COLORS = { line: [217, 221, 226], tone: [89, 97, 107] };

const ASCII_COLUMNS = 16;
const ASCII_ROWS = 10;
const ASCII_CELL = { width: 11, height: 18 };

// Redraws the icon's own paths on a tiny grid, keeping every cell fully on or off.
// Extras only exist while the icon is animating, so they are left out.
const readIconCells = (svg: SVGSVGElement, columns: number, rows: number) => {
    const cells: (keyof typeof PIXEL_COLORS | null)[] = Array(columns * rows).fill(null);
    const scratch = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!scratch) return cells;

    scratch.canvas.width = columns;
    scratch.canvas.height = rows;

    svg.querySelectorAll('path:not(.icon-extra)').forEach(path => {
        const isTone = path.hasAttribute('fill');
        const shape = new Path2D(path.getAttribute('d') ?? '');

        scratch.setTransform(1, 0, 0, 1, 0, 0);
        scratch.clearRect(0, 0, columns, rows);
        scratch.scale(columns / 24, rows / 24);
        scratch.lineWidth = 24 / columns;
        scratch.lineCap = scratch.lineJoin = 'round';
        if (isTone) scratch.fill(shape);
        else scratch.stroke(shape);

        const { data } = scratch.getImageData(0, 0, columns, rows);
        for (let i = 0; i < cells.length; i++) {
            if (data[i * 4 + 3] > 105) cells[i] = isTone ? 'tone' : 'line';
        }
    });

    return cells;
}

const drawPixelIcon = (svg: SVGSVGElement, canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    readIconCells(svg, canvas.width, canvas.height).forEach((cell, i) => {
        if (!cell) return;
        ctx.fillStyle = `rgb(${PIXEL_COLORS[cell].join()})`;
        ctx.fillRect(i % canvas.width, Math.floor(i / canvas.width), 1, 1);
    });
}

const drawAsciiIcon = (svg: SVGSVGElement, canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `bold ${ASCII_CELL.height}px monospace`;
    ctx.textBaseline = 'top';
    readIconCells(svg, ASCII_COLUMNS, ASCII_ROWS).forEach((cell, i) => {
        if (!cell) return;
        ctx.fillStyle = cell === 'line' ? '#d9dde2' : '#8b929a';
        ctx.fillText(cell === 'line' ? '#' : ':', (i % ASCII_COLUMNS) * ASCII_CELL.width, Math.floor(i / ASCII_COLUMNS) * ASCII_CELL.height);
    });
}

const DuotoneIcon = ({ children, className = '', size = 24, strokeWidth = 1.5 }: DuotoneIconProps) => {
    const svgRef = useRef<SVGSVGElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const mode = useVisualMode();
    const isAscii = mode === 'ascii';
    const isRedrawn = isAscii || mode === 'pixel';
    const isLarge = size > 40;
    const grid = isLarge ? 24 : 16;
    const pixelSize = isLarge ? 72 : 32;

    useEffect(() => {
        if (!isRedrawn || !svgRef.current || !canvasRef.current) return;
        const draw = isAscii ? drawAsciiIcon : drawPixelIcon;
        draw(svgRef.current, canvasRef.current);
    }, [isRedrawn, isAscii, children]);

    return (
        <>
            <svg
                ref={svgRef}
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                overflow="visible"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`duotone-icon ${className}`}
                style={isRedrawn ? { display: 'none' } : undefined}
                aria-hidden="true"
            >
                {children}
            </svg>
            {isRedrawn && (
                <canvas
                    ref={canvasRef}
                    key={mode}
                    width={isAscii ? ASCII_COLUMNS * ASCII_CELL.width : grid}
                    height={isAscii ? ASCII_ROWS * ASCII_CELL.height : grid}
                    className={isAscii ? undefined : 'pixel-icon'}
                    style={{ width: pixelSize, height: pixelSize, margin: (size - pixelSize) / 2 }}
                    aria-hidden="true"
                />
            )}
        </>
    );
}

const Tone = ({ d, className }: ShapeProps) => (
    <path className={className} d={d} fill="var(--icon-tone)" transform={TONE_OFFSET} />
);

const Line = ({ d, className }: ShapeProps) => (
    <path className={className} d={d} stroke="var(--icon-line)" />
);

// A closed shape in both tones. They share a group so animations move them together.
const Shape = ({ d, className }: ShapeProps) => (
    <g className={className}>
        <Tone d={d} />
        <Line d={d} />
    </g>
);

const circle = (cx: number, cy: number, r: number) =>
    `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

export {
    DuotoneIcon,
    Tone,
    Line,
    Shape,
    circle,
}
