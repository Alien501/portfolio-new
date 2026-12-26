'use client'

import { useEffect, useRef, useState } from 'react';
import { alienReact } from '@/lib/alien';
import { applyVisualMode, getVisualMode, MODE_REQUEST_EVENT, useVisualMode, VisualMode } from '@/lib/visualMode';
import { unlockSecret } from '@/lib/secrets';
import { isSoundOn, playSound, setSoundOn } from '@/lib/sound';
import './VisualModes.css';
import '../pixel/PixelMode.css';
import '../cartoon/CartoonMode.css';
import '../ascii/AsciiMode.css';

type PaintCell = (ctx: CanvasRenderingContext2D, x: number, y: number, index: number) => void;

const CELL_SIZE = 40;
const SWEEP_MS = 380;
const FRAME_MS = 32;
const BLOCK_SHADES = ['#08090c', '#111418', '#1b1f25', '#2c3138'];
const ASCII_CHARS = '01<>/\\{}[]#*+=-:.501';

const MODE_LINES: Record<VisualMode, string> = {
    cartoon: 'my hooman is a cartoon now. the plot was already there.',
    pixel: 'my hooman now runs at 8 bits. no difference in performance.',
    ascii: 'just text now. my hooman always preferred texting anyway.',
};

const PAINT_CELL: Record<VisualMode, PaintCell> = {
    cartoon: (ctx, x, y) => {
        ctx.fillStyle = '#0b0c10';
        ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
        ctx.fillStyle = '#d9dde2';
        ctx.beginPath();
        ctx.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, CELL_SIZE * .32, 0, Math.PI * 2);
        ctx.fill();
    },
    pixel: (ctx, x, y, index) => {
        ctx.fillStyle = BLOCK_SHADES[index % BLOCK_SHADES.length];
        ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
    },
    ascii: (ctx, x, y) => {
        ctx.fillStyle = '#05060f';
        ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
        ctx.fillStyle = '#8b929a';
        ctx.font = '16px monospace';
        ctx.textBaseline = 'top';
        for (let i = 0; i < 8; i++) {
            const char = ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
            ctx.fillText(char, x + (i % 4) * 10, y + 2 + Math.floor(i / 4) * 20);
        }
    },
};

export default function VisualModes() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const mode = useVisualMode();
    const [hasSound, setHasSound] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;

        setHasSound(isSoundOn());
        applyVisualMode(getVisualMode());

        const switchTo = (next: VisualMode | null) => {
            applyVisualMode(next);
            playSound('on');
            alienReact({ line: next ? MODE_LINES[next] : 'back to full resolution. every flaw included.', duration: 5000 });
            if (next) unlockSecret(next);
        };

        // Cells cover the screen, the mode changes underneath, then they clear again
        const onRequest = (e: Event) => {
            if (interval) return;

            const requested = (e as CustomEvent<VisualMode>).detail;
            const next = requested === getVisualMode() ? null : requested;

            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d');
            if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                switchTo(next);
                return;
            }

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            canvas.style.display = 'block';

            const columns = Math.ceil(canvas.width / CELL_SIZE);
            const rows = Math.ceil(canvas.height / CELL_SIZE);
            // Cartoons wipe diagonally across the screen, the other two dissolve at random
            const getOrder = (i: number) => requested === 'cartoon' ? i % columns + Math.floor(i / columns) : Math.random();
            const cells = Array.from({ length: columns * rows }, (_, i) => ({ i, order: getOrder(i) }))
                .sort((a, b) => a.order - b.order)
                .map(({ i }) => i);
            const getX = (cell: number) => (cell % columns) * CELL_SIZE;
            const getY = (cell: number) => Math.floor(cell / columns) * CELL_SIZE;

            const startedAt = performance.now();
            let filled = 0;
            let cleared = 0;

            interval = setInterval(() => {
                const progress = (performance.now() - startedAt) / SWEEP_MS;
                const fillTo = Math.min(cells.length, Math.floor(progress * cells.length));

                for (; filled < fillTo; filled++) {
                    PAINT_CELL[requested](ctx, getX(cells[filled]), getY(cells[filled]), cells[filled]);
                    if (filled === cells.length - 1) switchTo(next);
                }

                const clearTo = Math.min(cells.length, Math.floor((progress - 1.3) * cells.length));
                for (; cleared < clearTo; cleared++) {
                    ctx.clearRect(getX(cells[cleared]), getY(cells[cleared]), CELL_SIZE, CELL_SIZE);
                }

                if (cleared === cells.length && interval) {
                    clearInterval(interval);
                    interval = null;
                    canvas.style.display = 'none';
                }
            }, FRAME_MS);
        };

        const onPointerDown = () => playSound('click');

        window.addEventListener(MODE_REQUEST_EVENT, onRequest);
        window.addEventListener('pointerdown', onPointerDown);
        return () => {
            window.removeEventListener(MODE_REQUEST_EVENT, onRequest);
            window.removeEventListener('pointerdown', onPointerDown);
            if (interval) clearInterval(interval);
        };
    }, []);

    const onSoundToggled = () => {
        setSoundOn(!hasSound);
        setHasSound(!hasSound);
        if (!hasSound) {
            playSound('on');
            unlockSecret('sound');
        }
    }

    const soundLabel = hasSound ? 'Turn sound off' : 'Turn sound on';

    return (
        <>
            <canvas ref={canvasRef} className="mode-transition" aria-hidden="true" />
            {mode === 'pixel' && (
                <button
                    type="button"
                    className={`pixel-sound ${hasSound ? '' : 'pixel-sound-off'}`}
                    onClick={onSoundToggled}
                    aria-label={soundLabel}
                    title={soundLabel}
                >
                    ♪
                </button>
            )}
        </>
    );
}
