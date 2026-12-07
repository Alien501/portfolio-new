'use client'

import { useEffect, useState } from 'react';

type Status = {
    time: string,
    line: string,
}

const HOME_TIME_ZONE = 'Asia/Kolkata';
const REFRESH_MS = 30000;

const getStatusLines = (hour: number, isWeekend: boolean): string[] => {
    if (hour < 2) return ["should be asleep by 2. bold of the clock to assume.", 'one more game. allegedly.'];
    if (hour < 6) return ['asleep. try again later.', 'asleep. a free trial of not existing.'];

    if (isWeekend) {
        if (hour < 10) return ['asleep. it is the weekend. be reasonable.'];
        return ['coding for fun. yes, voluntarily.', 'gaming. one more mission.', 'somewhere in the cycle: music, games, code, sleep.'];
    }

    if (hour < 8) return ['waking up. negotiating with the alarm.'];
    if (hour < 10) return ['awake. not yet a person.', 'getting ready. slowly.'];
    if (hour < 11) return ['on the way to office. almost.', 'reaching office. any minute now.'];
    if (hour < 19) return ['at office. debugging. the bug is winning.', 'at office. crafting something.', 'at office. calling the bug a feature.'];
    return ['off work. somewhere in the cycle: music, games, code.', 'one more game. allegedly.', 'headphones on. world off.'];
}

const getStatusLine = (hour: number, isWeekend: boolean, day: number) => {
    const lines = getStatusLines(hour, isWeekend);
    return lines[(hour + day) % lines.length];
}

const getStatus = (): Status => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: HOME_TIME_ZONE,
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'short',
        day: 'numeric',
        hour12: false,
    }).formatToParts(now);

    const getPart = (type: string) => parts.find(part => part.type === type)?.value ?? '';
    const hour = Number(getPart('hour')) % 24;
    const weekday = getPart('weekday');

    return {
        time: `${String(hour).padStart(2, '0')}:${getPart('minute')}`,
        line: getStatusLine(hour, weekday === 'Sat' || weekday === 'Sun', Number(getPart('day'))),
    };
}

export default function HoomanStatus() {
    const [status, setStatus] = useState<Status | null>(null);

    useEffect(() => {
        setStatus(getStatus());
        const interval = setInterval(() => setStatus(getStatus()), REFRESH_MS);
        return () => clearInterval(interval);
    }, []);

    if (!status) return null;

    return (
        <p className="hero-status font-ui">
            {/* <span className="hero-status-time">{status.time} IST</span> */}
            {/* <span aria-hidden="true"> · </span> */}
            {status.line}
        </p>
    );
}
