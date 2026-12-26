import { circle, DuotoneIcon, Line, Shape, Tone } from './duotone';
import './seasonal.css';

const SeasonalIcon = ({ children }: { children: React.ReactNode }) => (
    <DuotoneIcon className="seasonal-icon">{children}</DuotoneIcon>
);

const FLAME = 'M12 2c2.2 2.3 2.2 4.7 0 6.3-2.2-1.6-2.2-4 0-6.3z';

const SnowflakeIcon = () => (
    <SeasonalIcon>
        <g className="icon-snowflake">
            <Tone d="M12 5.5l5.6 3.25v6.5L12 18.5l-5.6-3.25v-6.5z" />
            <Line d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 4.2L12 6.7l2.5-2.5M9.5 19.8l2.5-2.5 2.5 2.5" />
        </g>
    </SeasonalIcon>
);

const SnowmanIcon = () => (
    <SeasonalIcon>
        <Line d="M6.9 14.5l-3.4-2" />
        <Line className="icon-snowman-arm" d="M17.1 14.5l3.4-2" />
        <Shape d={circle(12, 16, 5.5)} />
        <Line d="M12 14.5v.01M12 17.5v.01" />
        <g className="icon-snowman-head">
            <Shape d={circle(12, 7, 3.7)} />
            <Line d="M10.8 6.5v.01M13.2 6.5v.01" />
        </g>
    </SeasonalIcon>
);

const MugIcon = () => (
    <SeasonalIcon>
        <Line className="icon-steam" d="M8.5 3c-1 1.2 1 1.8 0 3" />
        <Line className="icon-steam icon-steam-late" d="M12.5 3c-1 1.2 1 1.8 0 3" />
        <Line d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
        <Shape d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
    </SeasonalIcon>
);

const TreeIcon = () => (
    <SeasonalIcon>
        <Line d="M12 19.5V22" />
        <g className="icon-tree">
            <Shape d="M12 2.5l4.5 6H14l4 5.5h-3l4 5.5H5L9 14H6l4-5.5H7.5z" />
            <Line className="icon-tree-light" d="M12 7.5v.01M13.5 16.5v.01" />
            <Line className="icon-tree-light icon-tree-light-late" d="M11 12v.01M9 17.5v.01" />
        </g>
    </SeasonalIcon>
);

const GiftIcon = () => (
    <SeasonalIcon>
        <Line className="icon-extra icon-gift-surprise" d="M12 10V7.5M9 10L7.5 8M15 10l1.5-2" />
        <Shape d="M4.5 11.5h15v9h-15z" />
        <Line d="M12 11.5v9" />
        <g className="icon-gift-lid">
            <Shape d="M3 7.5h18v4H3z" />
            <Line d="M12 7.5v4M12 7.5c-1.5-3.8-5.2-3.2-4.2-1.2.6 1.1 2.6 1.2 4.2 1.2zM12 7.5c1.5-3.8 5.2-3.2 4.2-1.2-.6 1.1-2.6 1.2-4.2 1.2z" />
        </g>
    </SeasonalIcon>
);

const BellIcon = () => (
    <SeasonalIcon>
        <Line className="icon-bell-clapper" d="M10.5 21a1.5 1.5 0 0 0 3 0" />
        <g className="icon-bell">
            <Line d="M12 3v2" />
            <Shape d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z" />
        </g>
    </SeasonalIcon>
);

const CandleIcon = () => (
    <SeasonalIcon>
        <Shape className="icon-candle-wax" d="M8.5 11h7v10h-7z" />
        <g className="icon-candle-top">
            <Line d="M12 8.5V11M8.5 13.5c1.2 2 2.3 2 3.5 0" />
            <Shape className="icon-flame" d={FLAME} />
        </g>
        <Line d="M6.5 21h11" />
    </SeasonalIcon>
);

const FireworkIcon = () => (
    <SeasonalIcon>
        <Line className="icon-firework-trail" d="M12 19.5V22" />
        <g className="icon-firework-burst">
            <Tone d="M12 5.5l1.2 2.8L16 9.5l-2.8 1.2L12 13.5l-1.2-2.8L8 9.5l2.8-1.2z" />
            <Line d="M12 2.5v3M12 13.5v3M5 9.5h3M16 9.5h3M7 4.5l2 2M15 12.5l2 2M17 4.5l-2 2M9 12.5l-2 2" />
        </g>
    </SeasonalIcon>
);

const GlassIcon = () => (
    <SeasonalIcon>
        <g className="icon-glass">
            <Shape d="M8 3h8l-1 7.5a3 3 0 0 1-6 0z" />
            <Line d="M12 13.5V21M8.5 21h7" />
            <Line className="icon-bubble" d="M11 9.5v.01" />
            <Line className="icon-bubble icon-bubble-late" d="M13 10.5v.01" />
        </g>
    </SeasonalIcon>
);

const DiyaIcon = () => (
    <SeasonalIcon>
        <Shape d="M3 13h18a9 8.5 0 0 1-18 0z" />
        <Line d="M12 9.5V13" />
        <Shape className="icon-flame icon-flame-tall" d="M12 2.5c2.2 2.3 2.2 4.7 0 6.3-2.2-1.6-2.2-4 0-6.3z" />
    </SeasonalIcon>
);

const PotIcon = () => (
    <SeasonalIcon>
        <Line className="icon-pot-foam" d="M7.5 8.5c-.5-3 2.5-3.5 3-1.5 0-3.5 4-3.5 4 0 1-2 3-1 2 1.5" />
        <Shape d="M5 11.5h14c1 5.5-2 9.5-7 9.5s-8-4-7-9.5z" />
        <Shape d="M6 8.5h12v3H6z" />
        <Line className="icon-extra icon-pot-drip" d="M7.5 9v4.5" />
        <Line className="icon-extra icon-pot-drip icon-pot-drip-late" d="M16.5 9v3.5" />
    </SeasonalIcon>
);

const SunIcon = () => (
    <SeasonalIcon>
        <Shape d={circle(12, 12, 4.5)} />
        <Line className="icon-sun-rays" d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" />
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
