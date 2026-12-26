'use client'

import { useEffect, useRef } from 'react';
import { useSeason } from '@/lib/useSeason';
import { getVisualMode } from '@/lib/visualMode';
import './Sparkles.css';

const GLYPHS = ['✦', '✧', '⋆'];
const ASCII_GLYPHS = ['*', '+', '.'];
const CARTOON_WORDS = ['POW!', 'BONK!', 'ZAP!', 'BOING!', 'OOF!'];
const CARTOON_WORD_COUNT = 1;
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
            const mode = getVisualMode();
            const glyphs = mode === 'ascii' ? ASCII_GLYPHS : GLYPHS;
            const wordCount = mode === 'cartoon' ? CARTOON_WORD_COUNT : 0;
            const count = isFirework ? FIREWORK_SPARKLES_PER_CLICK : SPARKLES_PER_CLICK;

            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
                const distance = isFirework ? 50 + Math.random() * 70 : 22 + Math.random() * 30;
                const sparkle = document.createElement('span');

                sparkle.className = isFirework ? 'sparkle sparkle-firework' : 'sparkle';
                sparkle.textContent = glyphs[i % glyphs.length];
                sparkle.style.left = `${e.clientX}px`;
                sparkle.style.top = `${e.clientY}px`;
                sparkle.style.fontSize = `${8 + Math.random() * 8}px`;
                if (i < wordCount) {
                    sparkle.classList.add('sparkle-word');
                    sparkle.textContent = CARTOON_WORDS[Math.floor(Math.random() * CARTOON_WORDS.length)];
                    sparkle.style.fontSize = '26px';
                }
                sparkle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
                sparkle.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
                sparkle.style.setProperty('--rot', `${i < wordCount ? Math.random() * 40 - 20 : Math.random() * 180 - 90}deg`);
                sparkle.addEventListener('animationend', () => sparkle.remove());

                layer.appendChild(sparkle);
            }
        };

        window.addEventListener('pointerdown', onPointerDown);
        return () => window.removeEventListener('pointerdown', onPointerDown);
    }, []);

    return <div ref={layerRef} className="sparkle-layer" aria-hidden="true" />;
}
