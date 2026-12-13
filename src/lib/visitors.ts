export type GuestbookEntry = {
    name: string;
    message: string;
    at: number;
}

export type VisitorInfo = {
    count: number | null;
    hasGuestbook: boolean;
    entries: GuestbookEntry[];
}

const COUNTED_KEY = 'alien501:counted';

let visitorInfo: Promise<VisitorInfo> | null = null;

const fetchVisitorInfo = async (): Promise<VisitorInfo> => {
    try {
        // Each tab session counts as one visit; reloads only read the number
        const wasCounted = sessionStorage.getItem(COUNTED_KEY);
        const [visit, guestbook] = await Promise.all([
            fetch('/api/visit', { method: wasCounted ? 'GET' : 'POST' }).then(res => res.json()),
            fetch('/api/guestbook').then(res => res.json()),
        ]);

        if (!wasCounted && typeof visit.count === 'number') sessionStorage.setItem(COUNTED_KEY, 'true');

        return {
            count: typeof visit.count === 'number' ? visit.count : null,
            hasGuestbook: Boolean(guestbook.configured),
            entries: guestbook.entries ?? [],
        };
    } catch (error) {
        console.error("Something went wrong while fetching visitor info!", error);
        return { count: null, hasGuestbook: false, entries: [] };
    }
}

// Shared by everything on the page, so the visit is only counted and fetched once
export const loadVisitorInfo = () => {
    visitorInfo ??= fetchVisitorInfo();
    return visitorInfo;
}
