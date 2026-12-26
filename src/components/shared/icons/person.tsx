import { circle, DuotoneIcon, Shape } from './duotone';
import './person.css';

const PersonIcon = () => (
    <DuotoneIcon className="person-icon-container">
        <Shape className="person-body person-parts" d="M4.5 20.5c0-4.2 3.3-6.5 7.5-6.5s7.5 2.3 7.5 6.5z" />
        <Shape className="person-head person-parts" d={circle(12, 7.5, 4)} />
    </DuotoneIcon>
);

export {
    PersonIcon
}
