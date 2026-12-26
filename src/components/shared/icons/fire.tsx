import { DuotoneIcon, Line, Shape } from './duotone';
import './fire.css';

const FireIcon = () => (
    <DuotoneIcon className="flame-container">
        <g className="flame-path">
            <Shape d="M12.5 2.5c.5 3.5 6 6 6 11.5a6.5 6.5 0 0 1-13 0c0-2.5 1.2-4.3 2.5-5.5.2 1.5.8 2.3 1.7 2.8C9.5 8 10.5 5 12.5 2.5z" />
            <Line d="M12 20.5c-3-1.5-2.5-4.5 0-6.5 2.5 2 3 5 0 6.5z" />
        </g>
    </DuotoneIcon>
);

export {
    FireIcon
}
