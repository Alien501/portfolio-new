'use client'

import { useEffect, useRef } from 'react';
import './Sparkles.css';

const GLYPHS = ['✦', '✧', '⋆'];
const SPARKLES_PER_CLICK = 6;

export default function Sparkles() {
    const layerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const onPointerDown = (e: PointerEvent) => {
            const layer = layerRef.current;
            if (!layer) return;

            for (let i = 0; i < SPARKLES_PER_CLICK; i++) {
                const angle = (Math.PI * 2 * i) / SPARKLES_PER_CLICK + Math.random() * 0.6;
                const distance = 22 + Math.random() * 30;
                const sparkle = document.createElement('span');

                sparkle.className = 'sparkle';
                sparkle.textContent = GLYPHS[i % GLYPHS.length];
                sparkle.style.left = `${e.clientX}px`;
                sparkle.style.top = `${e.clientY}px`;
                sparkle.style.fontSize = `${8 + Math.random() * 8}px`;
                sparkle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
                sparkle.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
                sparkle.style.setProperty('--rot', `${Math.random() * 180 - 90}deg`);
                sparkle.addEventListener('animationend', () => sparkle.remove());

                layer.appendChild(sparkle);
            }
        };

        window.addEventListener('pointerdown', onPointerDown);
        return () => window.removeEventListener('pointerdown', onPointerDown);
    }, []);

    return <div ref={layerRef} className="sparkle-layer" aria-hidden="true" />;
}
