import './seasonal.css';

const SeasonalIcon = ({ children }: { children: React.ReactNode }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="seasonal-icon">
            {children}
        </svg>
    );
}

const SnowflakeIcon = () => (
    <SeasonalIcon>
        <path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" />
        <path d="M9.5 4.2L12 6.7l2.5-2.5M9.5 19.8l2.5-2.5 2.5 2.5" />
    </SeasonalIcon>
);

const SnowmanIcon = () => (
    <SeasonalIcon>
        <circle cx="12" cy="7" r="3.5" />
        <circle cx="12" cy="16.5" r="5.5" />
        <path d="M6.9 14.5l-3.4-2M17.1 14.5l3.4-2" />
    </SeasonalIcon>
);

const MugIcon = () => (
    <SeasonalIcon>
        <path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
        <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
        <path d="M8.5 3c-1 1.2 1 1.8 0 3M12.5 3c-1 1.2 1 1.8 0 3" />
    </SeasonalIcon>
);

const TreeIcon = () => (
    <SeasonalIcon>
        <path d="M12 2.5l4.5 6H14l4 5.5h-3l4 5.5H5l4-5.5H6l4-5.5H7.5z" />
        <path d="M12 19.5V22" />
    </SeasonalIcon>
);

const GiftIcon = () => (
    <SeasonalIcon>
        <rect x="4" y="11" width="16" height="9.5" rx="1" />
        <rect x="3" y="7.5" width="18" height="3.5" rx="1" />
        <path d="M12 7.5v13" />
        <path d="M12 7.5c-1.5-3.8-5.2-3.2-4.2-1.2.6 1.1 2.6 1.2 4.2 1.2zM12 7.5c1.5-3.8 5.2-3.2 4.2-1.2-.6 1.1-2.6 1.2-4.2 1.2z" />
    </SeasonalIcon>
);

const BellIcon = () => (
    <SeasonalIcon>
        <path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z" />
        <path d="M10.5 21a1.5 1.5 0 0 0 3 0M12 3v2" />
    </SeasonalIcon>
);

const CandleIcon = () => (
    <SeasonalIcon>
        <rect x="9" y="10.5" width="6" height="10.5" rx="1" />
        <path d="M12 8.5v2" />
        <path className="seasonal-flame" d="M12 2.5c2 2.2 2 4.2 0 5.5-2-1.3-2-3.3 0-5.5z" />
    </SeasonalIcon>
);

const FireworkIcon = () => (
    <SeasonalIcon>
        <path d="M12 2.5v3M12 13.5v3M4.5 9.5h3M16.5 9.5h3M6.7 4.2l2.1 2.1M15.2 12.7l2.1 2.1M17.3 4.2l-2.1 2.1M8.8 12.7l-2.1 2.1" />
        <path d="M12 18.5V22" />
    </SeasonalIcon>
);

const GlassIcon = () => (
    <SeasonalIcon>
        <path d="M8 3h8l-1 7.5a3 3 0 0 1-6 0z" />
        <path d="M12 13.5V21M8.5 21h7" />
        <path d="M11 6.5v.01M13 8.5v.01" />
    </SeasonalIcon>
);

const DiyaIcon = () => (
    <SeasonalIcon>
        <path d="M3.5 13h17a8.5 8.5 0 0 1-17 0z" />
        <path className="seasonal-flame" d="M12 3.5c2 2.2 2 4.2 0 5.5-2-1.3-2-3.3 0-5.5z" />
        <path d="M12 9v4" />
    </SeasonalIcon>
);

const PotIcon = () => (
    <SeasonalIcon>
        <path d="M5 11h14c1 6-2 10-7 10s-8-4-7-10z" />
        <path d="M7 11V9h10v2" />
        <path d="M8 9c0-3 3-3 3-1 0-3 4-3 4 0 1-2 3-1 2 1" />
    </SeasonalIcon>
);

const SunIcon = () => (
    <SeasonalIcon>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
    </SeasonalIcon>
);

export {
    SnowflakeIcon,
    SnowmanIcon,
    MugIcon,
    TreeIcon,
    GiftIcon,
    BellIcon,
    CandleIcon,
    FireworkIcon,
    GlassIcon,
    DiyaIcon,
    PotIcon,
    SunIcon,
}
