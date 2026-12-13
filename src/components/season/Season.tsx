'use client'

import { useEffect, useState } from 'react';
import { useSeason } from '@/lib/useSeason';
import './Season.css';

type Snowflake = {
    id: number;
    left: string;
    size: string;
    opacity: number;
    duration: string;
    delay: string;
    drift: string;
}

const SNOW_KEY = 'alien501:snow';
const SNOWFLAKE_COUNT = 45;

const createSnowflakes = (): Snowflake[] => {
    return Array.from({ length: SNOWFLAKE_COUNT }, (_, id) => {
        const duration = 9 + Math.random() * 11;

        return {
            id,
            left: `${Math.random() * 100}%`,
            size: `${2 + Math.random() * 3}px`,
            opacity: 0.3 + Math.random() * 0.6,
            duration: `${duration}s`,
            delay: `-${Math.random() * duration}s`,
            drift: `${Math.random() * 80 - 40}px`,
        };
    });
}

export default function Season() {
    const season = useSeason();
    const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
    const [isSnowOn, setIsSnowOn] = useState(true);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        setSnowflakes(createSnowflakes());
        setIsSnowOn(localStorage.getItem(SNOW_KEY) !== 'off');
        setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);

    useEffect(() => {
        const root = document.documentElement;

        root.classList.toggle('season-winter', season.winter);
        root.classList.toggle('season-christmas', season.christmas);
        root.classList.toggle('season-newyear', season.newYear);
        root.classList.toggle('season-pongal', season.pongal);
        root.classList.toggle('season-diwali', season.diwali);
        root.classList.toggle('season-birthday', season.birthday);
    }, [season]);

    const onSnowToggled = () => {
        localStorage.setItem(SNOW_KEY, isSnowOn ? 'off' : 'on');
        setIsSnowOn(!isSnowOn);
    }

    if (!season.winter || prefersReducedMotion) return null;

    return (
        <>
            {isSnowOn && (
                <div className="snow-layer" aria-hidden="true">
                    {snowflakes.map(flake => (
                        <span
                            key={flake.id}
                            className="snowflake"
                            style={{
                                left: flake.left,
                                width: flake.size,
                                height: flake.size,
                                opacity: flake.opacity,
                                animationDuration: flake.duration,
                                animationDelay: flake.delay,
                                '--drift': flake.drift,
                            } as React.CSSProperties}
                        />
                    ))}
                </div>
            )}
            <button
                type="button"
                className={`snow-toggle ${isSnowOn ? '' : 'snow-toggle-off'}`}
                onClick={onSnowToggled}
                aria-pressed={isSnowOn}
                aria-label={isSnowOn ? 'Turn snow off' : 'Turn snow on'}
                title={isSnowOn ? 'Turn snow off' : 'Turn snow on'}
            >
                ❄
            </button>
        </>
    );
}
