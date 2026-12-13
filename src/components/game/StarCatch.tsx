'use client'

import { useEffect, useRef, useState } from 'react';
import { alienReact, GAME_EVENT } from '@/lib/alien';
import './StarCatch.css';

type FallingStar = {
    id: number;
    left: string;
    size: string;
    duration: string;
}

const GAME_SECONDS = 10;
const SPAWN_MS = 380;
const BEST_SCORE_KEY = 'alien501:best-stars';

const getVerdict = (score: number, best: number) => {
    if (score === 0) return 'zero stars. my hooman would be proud. same energy.';
    if (score > best) return `${score} stars. a new record. the sky files a complaint.`;
    if (score < 8) return `${score} stars. the sky is not impressed.`;
    return `${score} stars. okay, show-off.`;
}

export default function StarCatch() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [secondsLeft, setSecondsLeft] = useState(GAME_SECONDS);
    const [stars, setStars] = useState<FallingStar[]>([]);
    const scoreRef = useRef(0);
    const isPlayingRef = useRef(false);

    useEffect(() => {
        let spawnInterval: ReturnType<typeof setInterval> | null = null;
        let countdownInterval: ReturnType<typeof setInterval> | null = null;
        let nextStarId = 0;

        const stopTimers = () => {
            if (spawnInterval) clearInterval(spawnInterval);
            if (countdownInterval) clearInterval(countdownInterval);
        };

        const endGame = () => {
            stopTimers();
            isPlayingRef.current = false;
            setIsPlaying(false);
            setStars([]);

            const best = Number(localStorage.getItem(BEST_SCORE_KEY) ?? 0);
            const finalScore = scoreRef.current;
            if (finalScore > best) localStorage.setItem(BEST_SCORE_KEY, String(finalScore));

            alienReact({ line: getVerdict(finalScore, best), duration: 6000 });
        };

        const startGame = () => {
            if (isPlayingRef.current) return;

            isPlayingRef.current = true;
            scoreRef.current = 0;
            setScore(0);
            setSecondsLeft(GAME_SECONDS);
            setStars([]);
            setIsPlaying(true);

            let remaining = GAME_SECONDS;

            spawnInterval = setInterval(() => {
                nextStarId += 1;
                const star: FallingStar = {
                    id: nextStarId,
                    left: `${5 + Math.random() * 90}%`,
                    size: `${1.4 + Math.random() * 1.2}rem`,
                    duration: `${2.2 + Math.random() * 1.4}s`,
                };
                setStars(prev => [...prev, star]);
            }, SPAWN_MS);

            countdownInterval = setInterval(() => {
                remaining -= 1;
                setSecondsLeft(remaining);
                if (remaining <= 0) endGame();
            }, 1000);
        };

        window.addEventListener(GAME_EVENT, startGame);
        return () => {
            window.removeEventListener(GAME_EVENT, startGame);
            stopTimers();
        };
    }, []);

    const removeStar = (id: number) => setStars(prev => prev.filter(star => star.id !== id));

    const onStarCaught = (id: number) => {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        removeStar(id);
    }

    if (!isPlaying) return null;

    return (
        <div className="star-catch">
            <p className="star-catch-hud font-doto">
                CATCH THE STARS · {score} · 00:{String(secondsLeft).padStart(2, '0')}
            </p>
            {stars.map(star => (
                <button
                    key={star.id}
                    type="button"
                    className="star-catch-star"
                    style={{ left: star.left, fontSize: star.size, animationDuration: star.duration }}
                    onPointerDown={() => onStarCaught(star.id)}
                    onAnimationEnd={() => removeStar(star.id)}
                    aria-label="Catch star"
                >
                    ✦
                </button>
            ))}
        </div>
    );
}
