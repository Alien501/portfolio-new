
export type AlienProp = 'hat' | 'stars' | 'notes' | 'zzz';

export type AlienReaction = {
    line?: string;
    prop?: AlienProp;
    sleeping?: boolean;
    duration?: number;
}

export const ALIEN_EVENT = 'alien501:react';
export const SPACE_EVENT = 'alien501:space';
export const GAME_EVENT = 'alien501:game';

export const alienReact = (detail: AlienReaction) => {
    window.dispatchEvent(new CustomEvent<AlienReaction>(ALIEN_EVENT, { detail }));
}

export const launchSpaceMode = () => {
    window.dispatchEvent(new Event(SPACE_EVENT));
}

export const startStarCatch = () => {
    window.dispatchEvent(new Event(GAME_EVENT));
}
