'use client'

import { useEffect, useRef, useState } from 'react';
import { ALIEN_EVENT, AlienProp, AlienReaction, startStarCatch } from '@/lib/alien';
import { loadVisitorInfo, VisitorInfo } from '@/lib/visitors';
import { Season } from '@/lib/season';
import { useSeason } from '@/lib/useSeason';
import './Mascot.css';

const LINES = [
    "i'm 501. the alien half of alien501.",
    'my hooman is shy for exactly 4 minutes.',
    'then the jokes start. they get dark. you were warned.',
    '"one more game" was said at 11pm. it is 3am.',
    "my hooman's code works. nobody knows why. nobody asks.",
    "my hooman's sleep schedule is healthy. just in another timezone.",
    "my hooman isn't ignoring you. the battery is at 2%.",
    'psst. try typing joke. or rdr2. or space.',
];

const WINTER_LINES = ['it is cold. my hooman calls it hoodie season.'];

const CHRISTMAS_LINES = [
    'my hooman asked santa for fewer bugs. santa laughed.',
    'the hat stays on. i have decided.',
];

const NEW_YEAR_LINES = [
    'new year, same bugs.',
    "my hooman's resolution: sleep earlier. it is 3am.",
];

const PONGAL_LINES = ['pongalo pongal. my hooman is here for the sakkarai pongal.'];

const DIWALI_LINES = [
    'happy deepavali. my hooman bought sparklers. only sparklers.',
    'the loud ones scare me. i am from space. it is quiet there.',
];

const BIRTHDAY_LINES = [
    "it is my hooman's birthday. act surprised.",
    'one year closer to the void. there is cake, though.',
];

const GAME_CLICKS = 10;
const GAME_CLICK_WINDOW_MS = 4000;

const getVisitorLines = (visitors: VisitorInfo | null) => {
    if (!visitors) return [];

    const lines: string[] = [];
    if (visitors.count) lines.push(`you are hooman number ${visitors.count}. my hooman has met maybe 3 of them.`);

    // 501 reads out the two newest guestbook entries
    visitors.entries.slice(0, 2).forEach(entry => {
        lines.push(`${entry.name} wrote: "${entry.message}"`);
    });

    return lines;
}

// Seasonal lines go right after the introduction, so they turn up within a click or two
const getLines = (season: Season, visitors: VisitorInfo | null) => [
    LINES[0],
    ...(season.birthday ? BIRTHDAY_LINES : []),
    ...(season.diwali ? DIWALI_LINES : []),
    ...(season.pongal ? PONGAL_LINES : []),
    ...(season.newYear ? NEW_YEAR_LINES : []),
    ...(season.christmas ? CHRISTMAS_LINES : []),
    ...(season.winter ? WINTER_LINES : []),
    ...getVisitorLines(visitors),
    ...LINES.slice(1),
];

const PROP_TEXT: Partial<Record<AlienProp, string>> = {
    stars: '★★★★★',
    notes: '♪ ♫ ♪',
    zzz: 'z z z',
};

const DEFAULT_TALK_MS = 2600;

export default function Mascot() {
    const mascotRef = useRef<HTMLButtonElement | null>(null);
    const talkTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const isSleepingRef = useRef(false);
    const wokeAtRef = useRef(0);
    const lineIndexRef = useRef(0);
    const linesRef = useRef(LINES);
    const season = useSeason();

    const clickTimesRef = useRef<number[]>([]);
    const [visitors, setVisitors] = useState<VisitorInfo | null>(null);

    useEffect(() => {
        loadVisitorInfo().then(setVisitors);
    }, []);

    useEffect(() => {
        linesRef.current = getLines(season, visitors);
    }, [season, visitors]);

    const [line, setLine] = useState(LINES[0]);
    const [prop, setProp] = useState<AlienProp | null>(null);
    const [isHopping, setIsHopping] = useState(false);
    const [isTalking, setIsTalking] = useState(false);
    const [isSleeping, setIsSleeping] = useState(false);

    useEffect(() => {
        // Touch screens have no hover, so the bubble stays up for a moment after each line
        const talk = (duration: number) => {
            setIsTalking(true);
            if (talkTimeoutRef.current) clearTimeout(talkTimeoutRef.current);
            talkTimeoutRef.current = setTimeout(() => {
                setIsTalking(false);
                if (!isSleepingRef.current) setProp(null);
            }, duration);
        };

        const onMouseMove = (e: MouseEvent) => {
            const mascot = mascotRef.current;
            if (!mascot) return;

            const rect = mascot.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            const distance = Math.hypot(dx, dy) || 1;
            const reach = Math.min(1, distance / 200) * 2.5;

            mascot.style.setProperty('--look-x', `${(dx / distance) * reach}px`);
            mascot.style.setProperty('--look-y', `${(dy / distance) * reach}px`);
        };

        const onReaction = (e: Event) => {
            const reaction = (e as CustomEvent<AlienReaction>).detail;

            if (reaction.sleeping !== undefined) {
                isSleepingRef.current = reaction.sleeping;
                setIsSleeping(reaction.sleeping);
                if (!reaction.sleeping) wokeAtRef.current = Date.now();
            }

            setProp(reaction.prop ?? null);
            if (!isSleepingRef.current) setIsHopping(true);

            if (reaction.line) {
                setLine(reaction.line);
                talk(reaction.duration ?? 4000);
            }
        };

        const onClick = () => {
            // The tap that wakes 501 up shouldn't also skip its wake-up line
            if (Date.now() - wokeAtRef.current < 600) return;

            // Ten quick clicks in a row starts the star-catching game
            const now = Date.now();
            clickTimesRef.current = [...clickTimesRef.current, now].filter(time => now - time < GAME_CLICK_WINDOW_MS);
            if (clickTimesRef.current.length >= GAME_CLICKS) {
                clickTimesRef.current = [];
                setLine('fine. catch the stars. ten seconds.');
                talk(DEFAULT_TALK_MS);
                startStarCatch();
                return;
            }

            lineIndexRef.current = (lineIndexRef.current + 1) % linesRef.current.length;
            setLine(linesRef.current[lineIndexRef.current]);
            setProp(null);
            setIsHopping(true);
            talk(DEFAULT_TALK_MS);
        };

        const mascot = mascotRef.current;
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener(ALIEN_EVENT, onReaction);
        mascot?.addEventListener('click', onClick);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener(ALIEN_EVENT, onReaction);
            mascot?.removeEventListener('click', onClick);
            if (talkTimeoutRef.current) clearTimeout(talkTimeoutRef.current);
        };
    }, []);

    const propText = prop ? PROP_TEXT[prop] : undefined;

    return (
        <button
            ref={mascotRef}
            type="button"
            className={`mascot ${isTalking ? 'mascot-talking' : ''} ${isSleeping ? 'mascot-sleeping' : ''}`}
            aria-label="Say hi to 501, the alien"
        >
            <span className="mascot-bubble font-hand">{line}</span>
            {propText && <span className={`mascot-prop mascot-prop-${prop}`} aria-hidden="true">{propText}</span>}
            <span className="mascot-body">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="44"
                    height="44"
                    viewBox="0 0 64 64"
                    overflow="visible"
                    className={isHopping ? 'mascot-hop' : ''}
                    onAnimationEnd={(e) => {
                        if (e.animationName === 'mascotHop') setIsHopping(false);
                    }}
                >
                    <defs>
                        <linearGradient id="mascotGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                            <stop offset="0%" stopColor="var(--color-primary-light)" />
                            <stop offset="100%" stopColor="var(--color-primary-dark)" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M32 6C16 6 8 16 8 28c0 16 14 30 24 30s24-14 24-30C56 16 48 6 32 6z"
                        fill="url(#mascotGradient)"
                    />
                    <g className="mascot-eyes">
                        <ellipse cx="22" cy="31" rx="7" ry="10" transform="rotate(-20 22 31)" fill="#05060f" />
                        <ellipse cx="42" cy="31" rx="7" ry="10" transform="rotate(20 42 31)" fill="#05060f" />
                        <g className="mascot-pupils" fill="#ffffff">
                            <circle cx="23" cy="28" r="2.4" />
                            <circle cx="41" cy="28" r="2.4" />
                        </g>
                    </g>
                    <ellipse cx="14.5" cy="41" rx="3.5" ry="2" fill="#ffffff" opacity=".35" />
                    <ellipse cx="49.5" cy="41" rx="3.5" ry="2" fill="#ffffff" opacity=".35" />
                    <path d="M28 47q4 3.5 8 0" fill="none" stroke="#05060f" strokeWidth="2" strokeLinecap="round" />
                    {season.birthday && prop !== 'hat' && (
                        <g className="mascot-hat" strokeLinejoin="round">
                            <path d="M32 -18L20 7h24z" fill="#0b0c10" stroke="var(--color-primary-dark)" strokeWidth="1.5" />
                            <path d="M26.5 -6.5l8.5 4M23.5 0l14.5 5" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                            <circle cx="32" cy="-19" r="3.5" fill="#ffffff" />
                        </g>
                    )}
                    {season.pongal && !season.birthday && prop !== 'hat' && (
                        <g className="mascot-hat" strokeLinejoin="round">
                            <ellipse cx="32" cy="-1" rx="14" ry="9" fill="#0b0c10" stroke="var(--color-primary-dark)" strokeWidth="1.5" />
                            <rect x="22" y="-12" width="20" height="4" rx="2" fill="#0b0c10" stroke="var(--color-primary-dark)" strokeWidth="1.5" />
                            <path d="M24 -12c0-5 4-5 4-2 0-5 6-5 6-1 0-4 6-3 6 3z" fill="#ffffff" />
                        </g>
                    )}
                    {season.christmas && !season.birthday && prop !== 'hat' && (
                        <g className="mascot-hat" strokeLinejoin="round">
                            <path d="M14 6Q22 -20 53 -13Q44 -6 50 6Z" fill="#0b0c10" stroke="var(--color-primary-dark)" strokeWidth="1.5" />
                            <rect x="10" y="3" width="44" height="9" rx="4.5" fill="#ffffff" />
                            <circle cx="54" cy="-13" r="5" fill="#ffffff" />
                        </g>
                    )}
                    {prop === 'hat' && (
                        <g className="mascot-hat" stroke="var(--color-primary-dark)" strokeWidth="1.5" fill="#0b0c10" strokeLinejoin="round">
                            <path d="M19 9C19 -6 26 -9 32 -5C38 -9 45 -6 45 9Z" />
                            <path d="M4 10Q32 20 60 10Q58 4 50 7Q32 12 14 7Q6 4 4 10Z" />
                        </g>
                    )}
                </svg>
            </span>
        </button>
    );
}
