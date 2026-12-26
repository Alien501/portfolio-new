import { Hat } from '../mascot/MascotHat';

type AsciiAlienProps = {
    hat: Hat | null,
    className: string,
    onAnimationEnd: (e: React.AnimationEvent) => void,
}

const HATS: Record<Hat, string[]> = {
    cowboy: ['   .-^-.   ', '~~~=====~~~'],
    santa: ['    .--.o  ', '  _/____\\  '],
    party: ['     *     ', '    /:\\    '],
    pot: ['   ~°o°~   ', '   \\___/   '],
};

export default function AsciiAlien({ hat, className, onAnimationEnd }: AsciiAlienProps) {
    return (
        <span className={`ascii-alien ${className}`} onAnimationEnd={onAnimationEnd} aria-hidden="true">
            {hat && HATS[hat].map(row => <span key={row}>{row}</span>)}
            <span>{'  .-----.  '}</span>
            <span>{' /       \\ '}</span>
            <span className="ascii-eyes">
                <span className="eyes-open">{'|  @   @  |'}</span>
                <span className="eyes-shut">{'|  -   -  |'}</span>
            </span>
            <span>{' \\   ~   / '}</span>
            <span>{"  '-._.-'  "}</span>
        </span>
    );
}
