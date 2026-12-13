const HOME_TIME_ZONE = 'Asia/Kolkata';

// The clock back home, wherever the visitor happens to be
export const getHomeTime = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: HOME_TIME_ZONE,
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'short',
        day: 'numeric',
        hour12: false,
    }).formatToParts(date);

    const getPart = (type: string) => parts.find(part => part.type === type)?.value ?? '';
    const weekday = getPart('weekday');

    return {
        hour: Number(getPart('hour')) % 24,
        minute: getPart('minute'),
        day: Number(getPart('day')),
        isWeekend: weekday === 'Sat' || weekday === 'Sun',
    };
}
