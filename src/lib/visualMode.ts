'use client'

import { useEffect, useState } from 'react';

export const VISUAL_MODES = ['cartoon', 'pixel', 'ascii'] as const;

export type VisualMode = typeof VISUAL_MODES[number];

// Asks for the switch; VisualModes plays the transition and then applies it
export const MODE_REQUEST_EVENT = 'alien501:mode-request';
const MODE_CHANGE_EVENT = 'alien501:mode-change';
const MODE_KEY = 'alien501:mode';

export const getVisualMode = (): VisualMode | null => {
    const saved = sessionStorage.getItem(MODE_KEY);
    return VISUAL_MODES.find(mode => mode === saved) ?? null;
}

// Asking for the mode that is already on turns it off
export const requestVisualMode = (mode: VisualMode) => {
    window.dispatchEvent(new CustomEvent<VisualMode>(MODE_REQUEST_EVENT, { detail: mode }));
}

export const applyVisualMode = (mode: VisualMode | null) => {
    if (mode) sessionStorage.setItem(MODE_KEY, mode);
    else sessionStorage.removeItem(MODE_KEY);

    VISUAL_MODES.forEach(name => document.documentElement.classList.toggle(`${name}-mode`, name === mode));
    window.dispatchEvent(new Event(MODE_CHANGE_EVENT));
}

export const useVisualMode = () => {
    const [mode, setMode] = useState<VisualMode | null>(null);

    useEffect(() => {
        const update = () => setMode(getVisualMode());

        update();
        window.addEventListener(MODE_CHANGE_EVENT, update);
        return () => window.removeEventListener(MODE_CHANGE_EVENT, update);
    }, []);

    return mode;
}
