import { circle, DuotoneIcon, Line, Shape } from './duotone';

const ModeIcon = ({ children }: { children: React.ReactNode }) => (
    <DuotoneIcon size={64} strokeWidth={1.1}>{children}</DuotoneIcon>
);

const BoltIcon = () => (
    <ModeIcon>
        <Shape className="icon-bolt" d="M13.5 2L4.5 13.5H11L9.5 22l10-12.5H13z" />
    </ModeIcon>
);

const HeadphonesIcon = () => (
    <ModeIcon>
        <g className="icon-headphones">
            <Line d="M4 14.5V12a8 8 0 0 1 16 0v2.5" />
            <Shape d="M4 13.5h2.5A1.5 1.5 0 0 1 8 15v4a1.5 1.5 0 0 1-1.5 1.5H6a2 2 0 0 1-2-2z" />
            <Shape d="M20 13.5h-2.5A1.5 1.5 0 0 0 16 15v4a1.5 1.5 0 0 0 1.5 1.5h.5a2 2 0 0 0 2-2z" />
        </g>
        <Line className="icon-beat" d="M1.5 15.5v3M22.5 15.5v3" />
    </ModeIcon>
);

const GamepadIcon = () => (
    <ModeIcon>
        <g className="icon-gamepad">
            <Shape d="M7.5 6.5h9c3 0 4.3 3 5 7.5.5 3.5-2.5 5-4.5 2.5L15.5 15h-7L7 16.5C5 19 2 17.5 2.5 14c.7-4.5 2-7.5 5-7.5z" />
            <Line className="icon-dpad" d="M8.5 9v3.5M6.75 10.75h3.5" />
            <Line className="icon-button" d="M15.2 9.5v.01" />
            <Line className="icon-button icon-button-late" d="M17.2 11.8v.01" />
        </g>
    </ModeIcon>
);

const TerminalIcon = () => (
    <ModeIcon>
        <Shape d="M4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13A1.5 1.5 0 0 1 4.5 4z" />
        <Line d="M3 8h18M7 11.5l2.5 2.25L7 16" />
        <Line className="icon-typed" d="M12 16h4.5" />
    </ModeIcon>
);

const PlanetIcon = () => (
    <ModeIcon>
        <g className="icon-planet">
            <Shape d={circle(12, 12, 5.5)} />
            <Line d="M7 14.2c-3.5 2.3-5.3 4.3-4.6 5.2 1.1 1.5 7-1.3 12.6-5.4S23.7 6 22.6 4.6c-.7-.9-3.4-.1-6.9 1.7" />
        </g>
        <Line className="icon-orbit-star" d="M4.5 4v2M3.5 5h2" />
        <Line className="icon-orbit-star icon-orbit-star-late" d="M19.5 17.5v2M18.5 18.5h2" />
    </ModeIcon>
);

const BatteryIcon = () => (
    <ModeIcon>
        <Shape d="M4 7.5h13.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z" />
        <Line d="M22.3 11v2" />
        <Line className="hooman-battery-bar" d="M5.5 10.5v3" />
        <Line className="hooman-battery-bar" d="M9 10.5v3" />
        <Line className="hooman-battery-bar" d="M12.5 10.5v3" />
    </ModeIcon>
);

const MoonIcon = () => (
    <ModeIcon>
        <Shape className="icon-moon" d="M19.5 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 10.5 11z" />
        <Line className="icon-zzz" d="M14 4h3.5L14 8h3.5" />
        <Line className="icon-zzz icon-zzz-late" d="M19.5 8.5H22l-2.5 3H22" />
    </ModeIcon>
);

export {
    BoltIcon,
    HeadphonesIcon,
    GamepadIcon,
    TerminalIcon,
    PlanetIcon,
    BatteryIcon,
    MoonIcon,
}
