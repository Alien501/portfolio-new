'use client'

import { useEffect, useRef } from 'react';
import { useSeason } from '@/lib/useSeason';
import './Sparkles.css';

const GLYPHS = ['✦', '✧', '⋆'];
const SPARKLES_PER_CLICK = 6;
const FIREWORK_SPARKLES_PER_CLICK = 16;

export default function Sparkles() {
    const layerRef = useRef<HTMLDivElement | null>(null);
    const isFireworkRef = useRef(false);
    const { newYear, diwali, birthday } = useSeason();

    useEffect(() => {
        isFireworkRef.current = newYear || diwali || birthday;
    }, [newYear, diwali, birthday]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const onPointerDown = (e: PointerEvent) => {
            const layer = layerRef.current;
            if (!layer) return;

            const isFirework = isFireworkRef.current;
            const count = isFirework ? FIREWORK_SPARKLES_PER_CLICK : SPARKLES_PER_CLICK;

            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
                const distance = isFirework ? 50 + Math.random() * 70 : 22 + Math.random() * 30;
                const sparkle = document.createElement('span');

                sparkle.className = isFirework ? 'sparkle sparkle-firework' : 'sparkle';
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
