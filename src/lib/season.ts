export type Season = {
    winter: boolean;
    christmas: boolean;
    newYear: boolean;
    pongal: boolean;
    diwali: boolean;
    birthday: boolean;
}

export type SeasonPreview = 'winter' | 'xmas' | 'newyear' | 'pongal' | 'diwali' | 'bday';

export const SEASON_EVENT = 'alien501:season';
export const NO_SEASON: Season = { winter: false, christmas: false, newYear: false, pongal: false, diwali: false, birthday: false };

const PREVIEW_KEY = 'alien501:season-preview';

// Set this to turn on the birthday theme for that one day each year, e.g. { month: 5, day: 1 } for 1 May
const BIRTHDAY = {month: 12, day: 14} as { month: number, day: number } | null;

// Deepavali follows the lunar calendar, so each year's date is listed here as [month, day]
const DIWALI_DATES: Record<number, [number, number]> = {
    2026: [11, 8],
    2027: [10, 29],
    2028: [10, 17],
    2029: [11, 5],
    2030: [10, 26],
};

const PREVIEWS: Record<SeasonPreview, Season> = {
    winter: { ...NO_SEASON, winter: true },
    xmas: { ...NO_SEASON, winter: true, christmas: true },
    newyear: { ...NO_SEASON, winter: true, newYear: true },
    pongal: { ...NO_SEASON, pongal: true },
    diwali: { ...NO_SEASON, diwali: true },
    bday: { ...NO_SEASON, birthday: true },
};

const isDiwali = (date: Date) => {
    const diwali = DIWALI_DATES[date.getFullYear()];
    if (!diwali) return false;

    const festivalDay = new Date(date.getFullYear(), diwali[0] - 1, diwali[1]);
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const daysApart = Math.round((today.getTime() - festivalDay.getTime()) / 86400000);

    return Math.abs(daysApart) <= 1;
}

// Winter runs through December and January, with Christmas and New Year layered on top of it.
// Pongal takes those days over from winter: snow has no business at a harvest festival.
export const getSeasonForDate = (date: Date): Season => {
    const month = date.getMonth();
    const day = date.getDate();
    const pongal = month === 0 && day >= 14 && day <= 17;

    return {
        winter: (month === 11 || month === 0) && !pongal,
        christmas: month === 11 && day >= 20 && day <= 26,
        newYear: (month === 11 && day === 31) || (month === 0 && day <= 2),
        pongal,
        diwali: isDiwali(date),
        birthday: BIRTHDAY !== null && month === BIRTHDAY.month - 1 && day === BIRTHDAY.day,
    };
}

export const getSeasonPreview = (): SeasonPreview | null => {
    const preview = sessionStorage.getItem(PREVIEW_KEY);
    return preview && preview in PREVIEWS ? preview as SeasonPreview : null;
}

export const getSeason = (): Season => {
    const preview = getSeasonPreview();
    return preview ? PREVIEWS[preview] : getSeasonForDate(new Date());
}

// Turns a preview on, or back off if it is already showing. Returns whether it is now on.
export const toggleSeasonPreview = (preview: SeasonPreview) => {
    const isAlreadyOn = getSeasonPreview() === preview;

    if (isAlreadyOn) sessionStorage.removeItem(PREVIEW_KEY);
    else sessionStorage.setItem(PREVIEW_KEY, preview);

    window.dispatchEvent(new Event(SEASON_EVENT));
    return !isAlreadyOn;
}

// The year being welcomed: next year until the calendar turns, the current one just after
export const getNewYear = (date = new Date()) => {
    return date.getMonth() >= 6 ? date.getFullYear() + 1 : date.getFullYear();
}
