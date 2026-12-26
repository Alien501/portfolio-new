import { DuotoneIcon, Line, Shape } from './duotone';
import './star.css'

const StarIcon = () => (
    <DuotoneIcon className="star-container">
        <Shape className="star" d="M10.5 4c.8 5 2.5 6.7 7.5 7.5-5 .8-6.7 2.5-7.5 7.5-.8-5-2.5-6.7-7.5-7.5 5-.8 6.7-2.5 7.5-7.5z" />
        <Line d="M19 3v4M17 5h4" />
    </DuotoneIcon>
);

export {
    StarIcon
}
