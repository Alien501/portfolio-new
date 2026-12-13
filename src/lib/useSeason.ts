'use client'

import { useEffect, useState } from 'react';
import { getSeason, NO_SEASON, Season, SEASON_EVENT } from '@/lib/season';

export const useSeason = () => {
    const [season, setSeason] = useState<Season>(NO_SEASON);

    useEffect(() => {
        const updateSeason = () => setSeason(getSeason());

        updateSeason();
        window.addEventListener(SEASON_EVENT, updateSeason);
        return () => window.removeEventListener(SEASON_EVENT, updateSeason);
    }, []);

    return season;
}
