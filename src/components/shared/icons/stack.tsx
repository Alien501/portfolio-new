import { DuotoneIcon, Line, Shape } from './duotone';
import './stack.css';

const StackIcon = () => (
    <DuotoneIcon className="stack-container">
        <Line className="stack stack-3" d="M3 16.5l9 4.5 9-4.5" />
        <Line className="stack stack-2" d="M3 12l9 4.5 9-4.5" />
        <Shape className="stack stack-1" d="M12 3l9 4.5-9 4.5-9-4.5z" />
    </DuotoneIcon>
);

export {
    StackIcon
}
