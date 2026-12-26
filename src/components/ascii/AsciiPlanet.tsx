'use client'

import { useEffect, useRef } from 'react';

const COLUMNS = 44;
const ROWS = 22;
const RADIUS_X = 15;
const RADIUS_Y = 8;
const RING_TILT = -0.35;
const RING_FLATNESS = 0.28;
const FRAME_MS = 100;
const SPIN_PER_FRAME = 0.07;
const SHADES = '.:-=+*#%@';

const getStar = (column: number, row: number) => {
    const seed = (column * 73 + row * 151) % 97;
    return seed === 0 ? '*' : seed === 41 ? '.' : ' ';
}

const getCell = (column: number, row: number, spin: number) => {
    const x = (column - (COLUMNS - 1) / 2) / RADIUS_X;
    const y = (row - (ROWS - 1) / 2) / RADIUS_Y;

    // The ring is a flattened, tilted circle; its lower half passes in front of the planet
    const ringX = x * Math.cos(RING_TILT) + y * Math.sin(RING_TILT);
    const ringY = y * Math.cos(RING_TILT) - x * Math.sin(RING_TILT);
    const ringDistance = Math.hypot(ringX, ringY / RING_FLATNESS);
    const isRing = ringDistance > 1.18 && ringDistance < 1.46;
    const isPlanet = x * x + y * y < 1;

    if (isRing && (ringY > 0 || !isPlanet)) return ringDistance > 1.32 ? '-' : '=';
    if (!isPlanet) return getStar(column, row);

    const z = Math.sqrt(1 - x * x - y * y);
    const light = -0.5 * x - 0.5 * y + 0.7 * z;
    const longitude = Math.atan2(x, z) + spin;
    const bands = Math.sin(longitude * 3 + Math.sin(y * 5) * 1.5) * Math.cos(y * 4 + Math.sin(longitude * 2));
    const shade = Math.max(0, light * 0.8 + bands * 0.22);

    return SHADES[Math.min(SHADES.length - 1, Math.floor(shade * SHADES.length))];
}

const drawPlanet = (spin: number) =>
    Array.from({ length: ROWS }, (_, row) =>
        Array.from({ length: COLUMNS }, (_, column) => getCell(column, row, spin)).join('')
    ).join('\n');

export default function AsciiPlanet() {
    const planetRef = useRef<HTMLPreElement | null>(null);

    useEffect(() => {
        let spin = 0;
        const draw = () => {
            if (planetRef.current) planetRef.current.textContent = drawPlanet(spin);
            spin -= SPIN_PER_FRAME;
        };

        draw();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const interval = setInterval(draw, FRAME_MS);
        return () => clearInterval(interval);
    }, []);

    return <pre ref={planetRef} className="ascii-planet" role="img" aria-label="A ringed planet, slowly turning, made of text" />;
}
