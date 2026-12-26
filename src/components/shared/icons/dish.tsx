import { DuotoneIcon, Line, Shape } from './duotone';
import './dish.css'

const DishIcon = () => (
    <DuotoneIcon className="dish-container">
        <Line d="M7 18.5L5 21.5h7" />
        <Shape d="M4 7.5a9 9 0 0 0 11.5 11.5z" />
        <Line d="M9.8 13.2l3-3" />
        <Line className="wave-path wave-path-3" d="M13.5 6.5a4 4 0 0 1 3.5 3.5" />
        <Line className="wave-path wave-path-2" d="M13.5 2.5a8 8 0 0 1 7.5 7.5" />
    </DuotoneIcon>
);

export {
    DishIcon
}
