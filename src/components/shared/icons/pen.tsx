import { DuotoneIcon, Line, Shape } from './duotone';

const PenIcon = () => (
    <DuotoneIcon>
        <Line className="icon-extra icon-pen-ink" d="M3 22.5h12" />
        <g className="icon-pen">
            <Shape d="M16.5 3.5l4 4L8 20l-5 1 1-5z" />
            <Line d="M13.5 6.5l4 4M4 16l4 4" />
        </g>
    </DuotoneIcon>
);

export {
    PenIcon
}
