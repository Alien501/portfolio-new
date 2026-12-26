'use client'

import { useEffect, useState } from 'react';
import { alienReact, AlienReaction, launchSpaceMode, SPACE_EVENT } from '@/lib/alien';
import { SeasonPreview, toggleSeasonPreview } from '@/lib/season';
import { requestVisualMode, VISUAL_MODES } from '@/lib/visualMode';
import { openSecrets, SecretId, unlockSecret } from '@/lib/secrets';
import './EasterEggs.css';

type ShootingStar = {
    id: number;
    top: string;
    left: string;
    delay: string;
    length: string;
}

const IDLE_MS = 30000;
const SPACE_MODE_MS = 6500;
const SHOOTING_STAR_COUNT = 12;

const SECRET_WORDS: Partial<Record<SecretId, AlienReaction>> = {
    rdr2: { prop: 'hat', line: "my hooman always has a plan. it's always one more mission." },
    gta: { prop: 'stars', line: 'five stars. my hooman swears it was an accident.' },
    music: { prop: 'notes', line: "my hooman's headphones are basically an organ now." },
    '501': { line: "that's me. the alien half of alien501." },
};

const JOKES = [
    "my hooman fixed one bug. the bug had a family.",
    "my hooman's social battery died. we held a small funeral.",
    "deadlines love my hooman. it's a toxic relationship.",
    '"it works on my machine." a lovely thing to engrave.',
    'my hooman has a 5 year plan. it is mostly naps.',
    "production went down once. my hooman got very into space that day.",
    'my hooman said "trust me". git blame remembers.',
    "my hooman's code has no bugs. only witnesses.",
];

// Typing one of these previews that season on any date; typing it again goes back to the calendar
const SEASON_PREVIEWS: Record<SeasonPreview, string> = {
    winter: 'winter mode. my hooman still refuses a jacket.',
    xmas: 'ho ho ho. my hooman asked santa for fewer bugs. santa laughed.',
    newyear: 'new year, same bugs.',
    pongal: 'pongalo pongal. my hooman is here for the sakkarai pongal.',
    diwali: 'happy deepavali. my hooman bought sparklers. only sparklers.',
    bday: "it is my hooman's birthday. act surprised.",
};

const LONGEST_WORD = 7;

let hasGreetedDevTools = false;

const greetDevTools = () => {
    if (hasGreetedDevTools) return;
    hasGreetedDevTools = true;

    console.log(
        '%c 👽 oh, a fellow decoder. ',
        'background:#d9dde2;color:#0b0c10;font-size:14px;font-weight:700;border-radius:4px;padding:4px 0;'
    );
    console.log(
        "%cmy hooman also opens the network tab on every site, just to see how it works.\n" +
        "since you made it this far, some things to try on the page:\n\n" +
        "  type  rdr2 / gta / music / joke / 501\n" +
        "  type  space   (or click a star near the name)\n" +
        "  type  sleep   (or just leave me alone for 30 seconds)\n" +
        "  type  winter / xmas / newyear / pongal / diwali / bday   (again to undo)\n" +
        "  type  cartoon / pixel / ascii   (or click the big name 3, 5 or 8 times, fast)\n" +
        "  click me 10 times, fast\n" +
        "  type  secrets   to see what you've found\n\n" +
        "- 501",
        'color:#9ca3a8;font-size:12px;line-height:1.6;'
    );
}

export default function EasterEggs() {
    const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);

    useEffect(() => {
        greetDevTools();

        let typed = '';
        let jokeIndex = 0;
        let isSleeping = false;
        let idleTimeout: ReturnType<typeof setTimeout> | null = null;
        let spaceTimeout: ReturnType<typeof setTimeout> | null = null;

        const fallAsleep = (line?: string) => {
            isSleeping = true;
            unlockSecret('sleep');
            alienReact({ sleeping: true, prop: 'zzz', line });
        };

        const restartIdleTimer = () => {
            if (idleTimeout) clearTimeout(idleTimeout);
            idleTimeout = setTimeout(() => fallAsleep(), IDLE_MS);
        };

        const onActivity = () => {
            if (isSleeping) {
                isSleeping = false;
                alienReact({ sleeping: false, line: "i wasn't sleeping. i was buffering." });
            }
            restartIdleTimer();
        };

        const onSpaceMode = async () => {
            unlockSecret('space');
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                setShootingStars(
                    Array.from({ length: SHOOTING_STAR_COUNT }, (_, i) => ({
                        id: Date.now() + i,
                        top: `${Math.random() * 55}%`,
                        left: `${30 + Math.random() * 70}%`,
                        delay: `${Math.random() * 4.5}s`,
                        length: `${90 + Math.random() * 110}px`,
                    }))
                );
                if (spaceTimeout) clearTimeout(spaceTimeout);
                spaceTimeout = setTimeout(() => setShootingStars([]), SPACE_MODE_MS);
            }

            let line = 'somewhere up there, hoomans are floating. mine is jealous.';
            try {
                const res = await fetch('/api/space');
                const { count } = await res.json();
                if (typeof count === 'number' && count > 0) {
                    line = `${count} hoomans are in space right now. mine wants to be number ${count + 1}.`;
                }
            } catch (error) {
                console.error("Couldn't fetch the people in space count", error);
            }

            alienReact({ line, duration: 6000 });
        };

        const onKeyDown = (e: KeyboardEvent) => {
            const isTypingInField = e.target instanceof Element && e.target.closest('input, textarea, [contenteditable="true"]');
            if (isTypingInField || e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;

            typed = (typed + e.key.toLowerCase()).slice(-LONGEST_WORD);

            const visualMode = VISUAL_MODES.find(name => typed.endsWith(name));
            if (visualMode) {
                typed = '';
                requestVisualMode(visualMode);
                return;
            }

            if (typed.endsWith('secrets')) {
                typed = '';
                openSecrets();
                return;
            }

            if (typed.endsWith('space')) {
                typed = '';
                launchSpaceMode();
                return;
            }

            if (typed.endsWith('sleep')) {
                typed = '';
                fallAsleep("shh. practising my hooman's favourite hobby.");
                return;
            }

            if (typed.endsWith('joke')) {
                typed = '';
                alienReact({ line: JOKES[jokeIndex % JOKES.length], duration: 5000 });
                jokeIndex += 1;
                unlockSecret('joke');
                return;
            }

            const preview = (Object.keys(SEASON_PREVIEWS) as SeasonPreview[]).find(name => typed.endsWith(name));
            if (preview) {
                typed = '';
                const isOn = toggleSeasonPreview(preview);
                unlockSecret('season');
                alienReact({ line: isOn ? SEASON_PREVIEWS[preview] : 'back to the regular void.', duration: 5000 });
                return;
            }

            const word = (Object.keys(SECRET_WORDS) as SecretId[]).find(secret => typed.endsWith(secret));
            if (word) {
                typed = '';
                alienReact({ duration: 5000, ...SECRET_WORDS[word] });
                unlockSecret(word);
            }
        };

        const activityEvents = ['mousemove', 'pointerdown', 'keydown', 'touchstart', 'wheel'] as const;
        activityEvents.forEach(name => window.addEventListener(name, onActivity, { passive: true }));
        // Registered after the activity listeners so typing "sleep" isn't undone by its own last key
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener(SPACE_EVENT, onSpaceMode);
        restartIdleTimer();

        return () => {
            activityEvents.forEach(name => window.removeEventListener(name, onActivity));
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener(SPACE_EVENT, onSpaceMode);
            if (idleTimeout) clearTimeout(idleTimeout);
            if (spaceTimeout) clearTimeout(spaceTimeout);
        };
    }, []);

    return (
        <div className="shooting-star-layer" aria-hidden="true">
            {shootingStars.map(star => (
                <span
                    key={star.id}
                    className="shooting-star"
                    style={{ top: star.top, left: star.left, width: star.length, animationDelay: star.delay }}
                />
            ))}
        </div>
    );
}
