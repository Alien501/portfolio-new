import { circle, DuotoneIcon, Line, Shape } from './duotone';
import './rocket.css';

const RocketIcon = () => (
    <DuotoneIcon className="rocket-container">
        <Shape className="rocket-fire" d="M6.5 15c-2.2.6-3 3-3 5.5 2.5 0 4.9-.8 5.5-3z" />
        <g className="rocket-parts">
            <Shape d="M9.5 9H6l-3 4 4.5.5zM15 14.5V18l-4 3-.5-4.5z" />
            <Shape d="M7.5 13.5C8.5 8 13 3.5 20.5 3.5c0 7.5-4.5 12-10 13z" />
            <Line d={circle(14.5, 9.5, 1.7)} />
        </g>
    </DuotoneIcon>
);

export {
    RocketIcon
}
