'use client'

import { useEffect, useState } from 'react';
import { alienReact } from '@/lib/alien';
import { getFoundSecrets, openSecrets, SECRET_FOUND_EVENT, SecretId, SECRETS, SECRETS_OPEN_EVENT, useFoundSecrets } from '@/lib/secrets';
import { playSound } from '@/lib/sound';
import './Secrets.css';

const TOAST_MS = 4500;

const getVerdict = (count: number) => {
    if (count === SECRETS.length) return 'all of them. my hooman owes you a conversation.';
    if (count >= 8) return 'my hooman is mildly concerned.';
    if (count >= 4) return 'my hooman is mildly impressed.';
    return 'my hooman hid these. badly, apparently.';
}

export default function Secrets() {
    const found = useFoundSecrets();
    const [toast, setToast] = useState<SecretId | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        let toastTimeout: ReturnType<typeof setTimeout> | null = null;

        const onFound = (e: Event) => {
            setToast((e as CustomEvent<SecretId>).detail);
            playSound('secret');
            if (toastTimeout) clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                setToast(null);
                if (getFoundSecrets().length === SECRETS.length) {
                    alienReact({ line: getVerdict(SECRETS.length), duration: 8000 });
                }
            }, TOAST_MS);
        };
        const onOpen = () => setIsOpen(true);
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };

        window.addEventListener(SECRET_FOUND_EVENT, onFound);
        window.addEventListener(SECRETS_OPEN_EVENT, onOpen);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener(SECRET_FOUND_EVENT, onFound);
            window.removeEventListener(SECRETS_OPEN_EVENT, onOpen);
            window.removeEventListener('keydown', onKeyDown);
            if (toastTimeout) clearTimeout(toastTimeout);
        };
    }, []);

    const toastSecret = SECRETS.find(secret => secret.id === toast);

    return (
        <>
            <div role="status">
                {toastSecret && !isOpen && (
                    <button type="button" className="secret-toast font-ui" onClick={openSecrets}>
                        <span className="secret-toast-count">✦ {found.length} of {SECRETS.length}</span>
                        {toastSecret.title}
                    </button>
                )}
            </div>

            {isOpen && (
                <div className="secrets-backdrop" onClick={() => setIsOpen(false)}>
                    <div
                        className="secrets-panel thin-scrollbar"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Secrets found"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p className="font-display text-2xl text-gradient">{found.length} of {SECRETS.length} secrets</p>
                        <p className="secrets-verdict font-hand">{getVerdict(found.length)}</p>
                        <ul className="secrets-list">
                            {SECRETS.map(secret => {
                                const isFound = found.includes(secret.id);
                                return (
                                    <li key={secret.id} className={`secret-item font-ui ${isFound ? 'secret-item-found' : ''}`}>
                                        <span>{isFound ? `✦ ${secret.title}` : '???'}</span>
                                        <span className="secret-hint">{secret.hint}</span>
                                    </li>
                                );
                            })}
                        </ul>
                        <button type="button" className="secrets-close font-ui" autoFocus onClick={() => setIsOpen(false)}>
                            close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
