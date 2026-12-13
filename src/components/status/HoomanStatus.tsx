'use client'

import { useEffect, useState } from 'react';
import { getHomeTime } from '@/lib/homeTime';
import { Season } from '@/lib/season';
import { useSeason } from '@/lib/useSeason';

type Status = {
    time: string,
    line: string,
}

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

const getSeasonalLines = (season: Season): string[] => {
    if (season.birthday) return ['one year older. no wiser.'];
    if (season.diwali) return ['lighting lamps. avoiding the loud ones.'];
    if (season.pongal) return ['pongalo pongal. eating, mostly.'];
    if (season.newYear) return ['making resolutions. breaking them by friday.', 'new year, same bugs.'];
    if (season.christmas) return ['waiting for santa. and for the build.'];
    return [];
}

const getStatusLine = (hour: number, isWeekend: boolean, day: number, season: Season) => {
    const isAsleep = hour >= 2 && hour < 6;
    const lines = [...(isAsleep ? [] : getSeasonalLines(season)), ...getStatusLines(hour, isWeekend)];
    return lines[(hour + day) % lines.length];
}

const getStatus = (season: Season): Status => {
    const { hour, minute, day, isWeekend } = getHomeTime();

    return {
        time: `${String(hour).padStart(2, '0')}:${minute}`,
        line: getStatusLine(hour, isWeekend, day, season),
    };
}

export default function HoomanStatus() {
    const [status, setStatus] = useState<Status | null>(null);
    const season = useSeason();

    useEffect(() => {
        setStatus(getStatus(season));
        const interval = setInterval(() => setStatus(getStatus(season)), REFRESH_MS);
        return () => clearInterval(interval);
    }, [season]);

    if (!status) return null;

    return (
        <p className="hero-status font-ui">
            {/* <span className="hero-status-time">{status.time} IST</span> */}
            {/* <span aria-hidden="true"> · </span> */}
            {status.line}
        </p>
    );
}
