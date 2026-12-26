'use client'

import { useEffect, useRef } from 'react';
import { getHomeTime } from '@/lib/homeTime';

type Point = [x: number, y: number];
type Scene = 'desk' | 'office' | 'asleep';

const WIDTH = 112;
const HEIGHT = 106;
const ORIGIN_X = 56;
const ORIGIN_Y = 49;
const ROOM = 26;
const WALL = 22;
const FRAME_MS = 500;

const getScene = (hour: number, isWeekend: boolean): Scene => {
    if (hour >= 2 && hour < (isWeekend ? 10 : 8)) return 'asleep';
    if (!isWeekend && hour >= 10 && hour < 19) return 'office';
    return 'desk';
}

const DESCRIPTIONS: Record<Scene, string> = {
    desk: 'A small pixel room. The hooman is at the desk with headphones on.',
    office: 'A small pixel room. The chair is empty; the hooman is at the office.',
    asleep: 'A small pixel room. The hooman is asleep in bed.',
};

// One grid unit is two pixels across and one down, the classic 2:1 isometric angle
const project = (x: number, y: number, z: number): Point => [ORIGIN_X + (x - y) * 2, ORIGIN_Y + x + y - z * 2];

const drawRoom = (ctx: CanvasRenderingContext2D, scene: Scene, hour: number, frame: number) => {
    const image = ctx.createImageData(WIDTH, HEIGHT);
    const isDay = hour >= 6 && hour < 18;
    const light = scene === 'asleep' ? 0.55 : scene === 'office' ? 0.85 : 1;

    const setPixel = (x: number, y: number, shade: number, isGlowing = false) => {
        if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return;

        const value = isGlowing ? shade : shade * light;
        const i = (y * WIDTH + x) * 4;
        image.data[i] = value * 0.95;
        image.data[i + 1] = value * 0.98;
        image.data[i + 2] = Math.min(255, value * 1.04);
        image.data[i + 3] = 255;
    };

    // Filled by hand, pixel by pixel, because the canvas's own shapes come out with blurred edges
    const fill = (points: Point[], shade: number, isGlowing = false) => {
        const xs = points.map(point => point[0]);
        const ys = points.map(point => point[1]);

        for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
            for (let x = Math.floor(Math.min(...xs)); x < Math.max(...xs); x++) {
                let isInside = false;
                for (let a = 0, b = points.length - 1; a < points.length; b = a++) {
                    const [ax, ay] = points[a];
                    const [bx, by] = points[b];
                    if (ay > y + 0.5 !== by > y + 0.5 && x + 0.5 < ((bx - ax) * (y + 0.5 - ay)) / (by - ay) + ax) isInside = !isInside;
                }
                if (isInside) setPixel(x, y, shade, isGlowing);
            }
        }
    };

    // Panels lying flat, on the left wall (x fixed) or on the right wall (y fixed)
    const flat = (x: number, y: number, z: number, w: number, d: number, shade: number, glow = false) =>
        fill([project(x, y, z), project(x + w, y, z), project(x + w, y + d, z), project(x, y + d, z)], shade, glow);
    const onLeft = (x: number, y: number, z: number, d: number, h: number, shade: number, glow = false) =>
        fill([project(x, y, z), project(x, y + d, z), project(x, y + d, z + h), project(x, y, z + h)], shade, glow);
    const onRight = (x: number, y: number, z: number, w: number, h: number, shade: number, glow = false) =>
        fill([project(x, y, z), project(x + w, y, z), project(x + w, y, z + h), project(x, y, z + h)], shade, glow);

    const box = (x: number, y: number, z: number, w: number, d: number, h: number, shade: number) => {
        flat(x, y, z + h, w, d, shade);
        onRight(x, y + d, z, w, h, shade * 0.72);
        onLeft(x + w, y, z, d, h, shade * 0.5);
    };

    // Room shell
    box(0, 0, -2, ROOM, ROOM, 2, 74);
    for (let i = 0; i < ROOM; i += 4) flat(i, 0, 0, 2, ROOM, 82);
    onLeft(0, 0, 0, ROOM, WALL, 46);
    onRight(0, 0, 0, ROOM, WALL, 60);
    onLeft(0, 0, 0, ROOM, 1, 92);
    onRight(0, 0, 0, ROOM, 1, 110);

    // Window
    onRight(14, 0, 9, 8, 10, 170);
    onRight(15, 0, 10, 6, 8, isDay ? 205 : 14, true);
    if (!isDay) {
        onRight(18.5, 0, 14.5, 1.5, 2, 245, true);
        for (let i = 0; i < 4; i++) {
            const [x, y] = project(15.5 + i * 1.3, 0, 11 + ((i * 5) % 6));
            if ((i + frame) % 4) setPixel(Math.round(x), Math.round(y), 210, true);
        }
    }
    onRight(17.8, 0, 10, 0.5, 8, 170);

    // Alien poster
    onLeft(0, 6, 9, 8, 9, 130);
    onLeft(0, 7, 11, 6, 5, 215);
    onLeft(0, 8, 10, 4, 1, 215);
    onLeft(0, 7.5, 12, 1.5, 2, 20);
    onLeft(0, 11, 12, 1.5, 2, 20);

    // Bookshelf in the far right corner
    box(22.5, 0, 0, 3.5, 5, 14, 120);
    [1.5, 5.5, 9.5].forEach((z, i) => {
        onRight(23, 5, z, 2.5, 3, 24);
        onRight(23.2, 5, z, 0.8, 2.6, [225, 170, 200][i]);
        onRight(24.4, 5, z, 0.8, 2.2, [150, 230, 120][i]);
    });

    // Plant
    box(22.5, 7.5, 0, 2.5, 2.5, 2.5, 215);
    box(22.1, 7.1, 2.5, 3.3, 3.3, 2.5, 120);
    box(22.9, 7.9, 5, 1.8, 1.8, 2, 150);

    // Rug
    flat(12, 12, 0, 11, 10, 128);
    flat(13, 13, 0, 9, 8, 100);
    flat(15, 15, 0, 5, 4, 128);

    // Desk, monitor, mug
    box(2, 1, 0, 1, 5, 6, 110);
    box(12, 1, 0, 1, 5, 6, 110);
    box(2, 0, 6, 11, 6, 1, 190);
    box(6.5, 1.5, 7, 2, 1, 1, 90);
    box(3.5, 1, 8, 8, 1, 6, 70);
    if (scene === 'desk') {
        onRight(4, 2, 8.5, 7, 5, 225, true);
        [0, 1, 2].forEach(i => onRight(4.5, 2, 9.2 + i * 1.4, 2 + ((frame + i * 2) % 4), 0.7, 70, true));
    } else {
        onRight(4, 2, 8.5, 7, 5, 18);
    }
    flat(4.5, 3.6, 7, 5, 1.6, 235);
    box(11, 4, 7, 1, 1, 1.4, 240);

    // Chair, and whoever is on it
    box(6, 8, 0, 3.5, 3.5, 3, 80);
    if (scene === 'desk') {
        const nod = frame % 4 === 0 ? 0 : 0.5;
        box(6.3, 8.3, 3, 3, 2, 5, 150);
        box(6.5, 8.2, 8 + nod, 2.6, 2.4, 3, 40);
        box(5.9, 8.8, 8.3 + nod, 0.7, 1.2, 1.8, 245);
        box(9, 8.8, 8.3 + nod, 0.7, 1.2, 1.8, 245);
        box(6.2, 9.1, 11 + nod, 3.2, 0.6, 0.6, 245);
    }
    box(6, 11, 3, 3.5, 0.8, 4, 96);

    // Bed
    box(0, 14, 0, 9, 12, 2, 105);
    box(0, 14, 2, 9, 12, 2, 225);
    box(0, 13.5, 0, 9, 0.8, 7, 140);
    box(1.5, 15, 4, 6, 3, 1, 250);
    if (scene === 'asleep') {
        const breath = frame % 4 < 2 ? 0 : 0.4;
        box(3.2, 15.4, 5, 2.6, 2.2, 1.6, 60);
        box(0, 18, 4, 9, 8, 0.8, 165);
        box(2.2, 18, 4.8, 4.6, 6.5, 1.4 + breath, 165);
    } else {
        box(0, 19, 4, 9, 7, 0.8, 150);
    }

    ctx.putImageData(image, 0, 0);

    if (scene === 'asleep') {
        ctx.fillStyle = '#d9dde2';
        for (let i = 0; i <= frame % 3; i++) {
            const x = 38 + i * 6;
            const y = 40 - i * 7;
            ctx.fillRect(x, y, 4, 1);
            ctx.fillRect(x + 2, y + 1, 1, 1);
            ctx.fillRect(x + 1, y + 2, 1, 1);
            ctx.fillRect(x, y + 3, 4, 1);
        }
    }
}

export default function PixelRoom() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let frame = 1;
        const draw = () => {
            const { hour, isWeekend } = getHomeTime();
            const scene = getScene(hour, isWeekend);

            canvas.setAttribute('aria-label', DESCRIPTIONS[scene]);
            drawRoom(ctx, scene, hour, frame);
        };

        draw();
        const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const interval = setInterval(() => {
            if (!isStill) frame += 1;
            draw();
        }, FRAME_MS);
        return () => clearInterval(interval);
    }, []);

    return <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="pixel-room" role="img" />;
}
