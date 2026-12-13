'use client'

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NOW } from '@/lib/now';
import './Hooman.css';

type NowPlaying = {
    configured: boolean,
    isPlaying?: boolean,
    title?: string,
    artist?: string,
}

type HoomanMode = {
    mode: string,
    title: string,
    note: string,
    icon: React.ReactNode,
    isLive?: boolean,
}

const games = [
    { title: 'RDR2', note: 'one more mission. famous last words.' },
    { title: 'GTA 6', note: 'five stars. zero regrets.' },
    { title: 'The Walking Dead', note: 'gets attached. loses everyone. plays again.' },
    { title: 'It Takes Two', note: 'player 2 slot: still vacant.' },
    { title: 'some simulator, again', note: 'simulating a job. after the job.' },
];

const MODE_DURATION_MS = 5000;
const NOW_PLAYING_REFRESH_MS = 60000;

const Icon = ({ children }: { children: React.ReactNode }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {children}
    </svg>
);

const getListeningMode = (nowPlaying: NowPlaying | null): HoomanMode => {
    const icon = (
        <Icon>
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <path d="M4 14h3v6H5a1 1 0 0 1-1-1z" />
            <path d="M20 14h-3v6h2a1 1 0 0 0 1-1z" />
        </Icon>
    );

    if (!nowPlaying?.title) {
        return { mode: 'Listening', title: 'something on loop', note: 'headphones on. world off.', icon };
    }

    return {
        mode: 'Listening',
        title: nowPlaying.artist ? `${nowPlaying.title} · ${nowPlaying.artist}` : nowPlaying.title,
        note: nowPlaying.isPlaying ? 'playing right now' : 'last thing on repeat',
        icon,
        isLive: nowPlaying.isPlaying,
    };
}

const getModes = (nowPlaying: NowPlaying | null, round: number): HoomanMode[] => [
    {
        mode: 'Right now',
        title: NOW.text,
        note: `as of ${NOW.updated}.`,
        icon: (
            <Icon>
                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </Icon>
        ),
    },
    getListeningMode(nowPlaying),
    {
        mode: 'Playing',
        title: games[round % games.length].title,
        note: games[round % games.length].note,
        icon: (
            <Icon>
                <rect x="2" y="7" width="20" height="10" rx="5" />
                <path d="M7 10v4M5 12h4" />
                <circle cx="15.5" cy="11" r=".6" />
                <circle cx="18" cy="13.5" r=".6" />
            </Icon>
        ),
    },
    {
        mode: 'Decoding',
        title: 'how things work under the hood',
        note: 'curiosity killed the cat. the cat had no devtools.',
        icon: (
            <Icon>
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
            </Icon>
        ),
    },
    {
        mode: 'Stargazing',
        title: 'the night sky, and everything past it',
        note: "the universe doesn't care. weirdly comforting.",
        icon: (
            <Icon>
                <circle cx="12" cy="12" r="5" />
                <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-20 12 12)" />
            </Icon>
        ),
    },
    {
        mode: 'Social battery',
        title: 'ambivert',
        note: 'died at the last party. still mourning.',
        icon: (
            <Icon>
                <rect x="2" y="8" width="17" height="8" rx="2" />
                <path d="M22 11v2" />
                <path className="hooman-battery-bar" d="M6 11v2" />
                <path className="hooman-battery-bar" d="M9.5 11v2" />
                <path className="hooman-battery-bar" d="M13 11v2" />
            </Icon>
        ),
    },
    {
        mode: 'Sleeping',
        title: 'recharging',
        note: 'a free trial of not existing.',
        icon: (
            <Icon>
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
            </Icon>
        ),
    },
];

export default function Hooman() {
    const [step, setStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [nowPlaying, setNowPlaying] = useState<NowPlaying | null>(null);

    const modeCount = getModes(null, 0).length;
    const modes = getModes(nowPlaying, Math.floor(step / modeCount));
    const current = step % modeCount;
    const mode = modes[current];

    useEffect(() => {
        const getNowPlaying = async () => {
            try {
                const res = await fetch('/api/now-playing');
                if (res.ok) setNowPlaying(await res.json());
            } catch (error) {
                console.error("Something went wrong while fetching now playing!", error);
            }
        };

        getNowPlaying();
        const interval = setInterval(getNowPlaying, NOW_PLAYING_REFRESH_MS);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (isPaused) return;

        const timeout = setTimeout(() => setStep(prev => prev + 1), MODE_DURATION_MS);
        return () => clearTimeout(timeout);
    }, [step, isPaused]);

    return (
        <div
            className="hooman-container relative h-full min-h-[240px] overflow-hidden cursor-pointer"
            onClick={() => setStep(prev => prev + 1)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${mode.mode}-${mode.title}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="hooman-mode"
                >
                    <span className="hooman-icon">{mode.icon}</span>
                    <p className="hooman-mode-label font-ui">
                        {mode.isLive && <span className="hooman-live-dot" aria-hidden="true" />}
                        {mode.mode}
                    </p>
                    <p className="font-ui text-lg leading-snug tracking-wide bg-gradient-to-t from-primary-light/80 to-primary-dark/80 bg-clip-text text-transparent">
                        {mode.title}
                    </p>
                    <p className="hooman-note font-hand">{mode.note}</p>
                </motion.div>
            </AnimatePresence>

        </div>
    );
}
