'use client'

import { useEffect } from 'react';
import { getHomeTime } from '@/lib/homeTime';
import './Sky.css';

const REFRESH_MS = 60000;

const getSkyPhase = (hour: number) => {
    if (hour < 5 || hour >= 20) return 'night';
    if (hour < 8) return 'dawn';
    if (hour < 18) return 'day';
    return 'dusk';
}

// Tints the background to match the time of day back home
export default function Sky() {
    useEffect(() => {
        const updateSky = () => {
            document.documentElement.dataset.sky = getSkyPhase(getHomeTime().hour);
        };

        updateSky();
        const interval = setInterval(updateSky, REFRESH_MS);
        return () => clearInterval(interval);
    }, []);

    return null;
}
