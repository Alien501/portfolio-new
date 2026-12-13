'use client'

import { useEffect, useState } from 'react';
import ShinyBorder from '@/components/shared/ShinyBorder';
import { GuestbookEntry, loadVisitorInfo } from '@/lib/visitors';
import './Guestbook.css';

export default function Guestbook() {
    const [entries, setEntries] = useState<GuestbookEntry[]>([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [website, setWebsite] = useState('');
    const [error, setError] = useState('');
    const [isSigning, setIsSigning] = useState(false);
    const [hasSigned, setHasSigned] = useState(false);

    useEffect(() => {
        loadVisitorInfo().then(info => setEntries(info.entries));
    }, []);

    const onSign = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSigning(true);

        try {
            const res = await fetch('/api/guestbook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, message, website }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error ?? 'Something went wrong. Try again later.');
                return;
            }

            if (data.entries) setEntries(data.entries);
            setName('');
            setMessage('');
            setHasSigned(true);
        } catch (error) {
            console.error("Something went wrong while signing the guestbook!", error);
            setError('Something went wrong. Try again later.');
        } finally {
            setIsSigning(false);
        }
    }

    return (
        <div className="guestbook">
            <form onSubmit={onSign} className="space-y-2">
                <input
                    className="contact-input font-wotfard"
                    placeholder="your name"
                    aria-label="Your name"
                    value={name}
                    maxLength={24}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    className="contact-input font-wotfard"
                    placeholder="leave a mark. one line."
                    aria-label="Your one-line message"
                    value={message}
                    maxLength={80}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <input
                    className="guestbook-trap"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />
                {error && <span className="contact-error">{error}</span>}
                <button
                    type="submit"
                    disabled={isSigning}
                    className={`w-full bg-primary-dark/10 outline outline-primary-light/0 relative rounded-md h-[32px] flex items-center justify-center cursor-pointer hover:shadow-[var(--shadow-inset)] transition-all duration-300 ${isSigning ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                    <ShinyBorder />
                    <span className="text-sm text-primary-dark/80">
                        {isSigning ? 'Signing...' : hasSigned ? 'Signed ✦ sign again' : 'Sign it'}
                    </span>
                </button>
            </form>

            <ul className="guestbook-entries thin-scrollbar">
                {entries.length === 0 && (
                    <li className="guestbook-empty font-hand">nobody yet. be the first hooman.</li>
                )}
                {entries.map(entry => (
                    <li key={`${entry.at}-${entry.name}`} className="guestbook-entry">
                        <span className="guestbook-name font-ui">{entry.name}</span>
                        <span className="guestbook-message font-hand">{entry.message}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
