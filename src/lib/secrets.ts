'use client'

import { useEffect, useState } from 'react';

export const SECRETS = [
    { id: 'name', title: 'secret identity', hint: 'the big name has two sides' },
    { id: 'cartoon', title: 'rubber hose', hint: 'knock on the big name. three times, quickly' },
    { id: 'pixel', title: '8-bit hooman', hint: 'five knocks. it starts to break' },
    { id: 'ascii', title: 'plain text', hint: 'eight knocks. only letters survive' },
    { id: 'sound', title: 'chiptune', hint: 'blocks can sing' },
    { id: 'game', title: 'star catcher', hint: '501 dislikes being poked. a lot.' },
    { id: 'space', title: 'stargazer', hint: 'some stars are close enough to touch' },
    { id: 'sleep', title: 'power nap', hint: 'do absolutely nothing' },
    { id: 'rdr2', title: 'outlaw', hint: 'type a western' },
    { id: 'gta', title: 'five stars', hint: 'type a crime spree' },
    { id: 'music', title: 'on loop', hint: 'type what the headphones are for' },
    { id: 'joke', title: 'tough crowd', hint: 'type what the hooman is known for' },
    { id: '501', title: 'first contact', hint: 'type the alien\'s name' },
    { id: 'season', title: 'time traveller', hint: 'type a festival, in any month' },
] as const;

export type SecretId = typeof SECRETS[number]['id'];

export const SECRET_FOUND_EVENT = 'alien501:secret-found';
export const SECRETS_OPEN_EVENT = 'alien501:secrets-open';

const SECRETS_KEY = 'alien501:secrets';

export const getFoundSecrets = (): SecretId[] => {
    try {
        const found = JSON.parse(localStorage.getItem(SECRETS_KEY) ?? '[]');
        return SECRETS.map(secret => secret.id).filter(id => found.includes(id));
    } catch {
        return [];
    }
}

export const unlockSecret = (id: SecretId) => {
    const found = getFoundSecrets();
    if (found.includes(id)) return;

    localStorage.setItem(SECRETS_KEY, JSON.stringify([...found, id]));
    window.dispatchEvent(new CustomEvent<SecretId>(SECRET_FOUND_EVENT, { detail: id }));
}

export const openSecrets = () => {
    window.dispatchEvent(new Event(SECRETS_OPEN_EVENT));
}

export const useFoundSecrets = () => {
    const [found, setFound] = useState<SecretId[]>([]);

    useEffect(() => {
        const update = () => setFound(getFoundSecrets());

        update();
        window.addEventListener(SECRET_FOUND_EVENT, update);
        return () => window.removeEventListener(SECRET_FOUND_EVENT, update);
    }, []);

    return found;
}
