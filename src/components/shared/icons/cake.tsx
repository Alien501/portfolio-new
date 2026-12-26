import { DuotoneIcon, Line, Shape } from './duotone';
import './cake.css';

const CakeIcon = () => (
    <DuotoneIcon>
        <Shape d="M4 20.5V13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7.5z" />
        <Line d="M4 15c1.3 1.8 2.7 1.8 4 0 1.3 1.8 2.7 1.8 4 0 1.3 1.8 2.7 1.8 4 0 1.3 1.8 2.7 1.8 4 0M12 11V8M2.5 20.5h19" />
        <Shape className="cake-fire" d="M12 2c1.8 2 1.8 3.7 0 4.8-1.8-1.1-1.8-2.8 0-4.8z" />
    </DuotoneIcon>
);

export {
    CakeIcon
}
