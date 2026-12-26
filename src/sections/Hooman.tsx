'use client'

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BatteryIcon, BoltIcon, GamepadIcon, HeadphonesIcon, MoonIcon, PlanetIcon, TerminalIcon } from '@/components/shared/icons/modes';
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
const NOW_PLAYING_REFRESH_MS = 20000;

const getListeningMode = (nowPlaying: NowPlaying | null): HoomanMode => {
    const icon = <HeadphonesIcon />;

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

const getModes = (nowPlaying: NowPlaying | null, liveGame: string | null, round: number): HoomanMode[] => [
    {
        mode: 'Right now',
        title: NOW.text,
        note: `as of ${NOW.updated}.`,
        icon: <BoltIcon />,
    },
    getListeningMode(nowPlaying),
    {
        mode: 'Playing',
        title: liveGame ?? games[round % games.length].title,
        note: liveGame ? 'in game right now. do not disturb.' : games[round % games.length].note,
        isLive: Boolean(liveGame),
        icon: <GamepadIcon />,
    },
    {
        mode: 'Decoding',
        title: 'how things work under the hood',
        note: 'curiosity killed the cat. the cat had no devtools.',
        icon: <TerminalIcon />,
    },
    {
        mode: 'Stargazing',
        title: 'the night sky, and everything past it',
        note: "the universe doesn't care. weirdly comforting.",
        icon: <PlanetIcon />,
    },
    {
        mode: 'Social battery',
        title: 'ambivert',
        note: 'died at the last party. still mourning.',
        icon: <BatteryIcon />,
    },
    {
        mode: 'Sleeping',
        title: 'recharging',
        note: 'a free trial of not existing.',
        icon: <MoonIcon />,
    },
];

export default function Hooman() {
    const [step, setStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [nowPlaying, setNowPlaying] = useState<NowPlaying | null>(null);
    const [liveGame, setLiveGame] = useState<string | null>(null);

    const modeCount = getModes(null, null, 0).length;
    const modes = getModes(nowPlaying, liveGame, Math.floor(step / modeCount));
    const current = step % modeCount;
    const mode = modes[current];

    useEffect(() => {
        const refresh = async () => {
            try {
                const [music, gaming] = await Promise.all([fetch('/api/now-playing'), fetch('/api/now-gaming')]);
                if (music.ok) setNowPlaying(await music.json());
                if (gaming.ok) setLiveGame((await gaming.json()).game);
            } catch (error) {
                console.error("Something went wrong while fetching what's playing!", error);
            }
        };

        refresh();
        const interval = setInterval(refresh, NOW_PLAYING_REFRESH_MS);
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
