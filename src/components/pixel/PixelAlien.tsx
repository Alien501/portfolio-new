import { Hat } from '../mascot/MascotHat';

type PixelAlienProps = {
    hat: Hat | null,
    className: string,
    onAnimationEnd: (e: React.AnimationEvent) => void,
}

const COLORS: Record<string, string> = {
    a: '#d9dde2',
    b: '#8b929a',
    d: '#59616b',
    k: '#05060f',
    w: '#ffffff',
};

const HEAD = [
    '....aaaaaaaa....',
    '..aaaaaaaaaaaa..',
    '.aaaaaaaaaaaaaa.',
    '.aaaaaaaaaaaaaa.',
    'aaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaa',
    '.aaaaaaaaaaaaaa.',
    '.baaaaaaaaaaaab.',
    '..baaakkkkaaab..',
    '...baaaaaaaab...',
    '....bbaaaabb....',
    '......bbbb......',
];

const EYES_OPEN = [
    '.kkk........kkk.',
    '.kwkk......kwkk.',
    '.kkkkk....kkkkk.',
    '..kkkk....kkkk..',
    '...kkk....kkk...',
];

const EYES_SHUT = ['..kkkk....kkkk..'];

const HATS: Record<Hat, { y: number, rows: string[] }> = {
    cowboy: { y: -4, rows: ['....ddd..ddd....', '....dddddddd....', '....wwwwwwww....', 'dd.dddddddddd.dd', '.dddddddddddddd.'] },
    santa: { y: -4, rows: ['......ddddd.....', '....dddddddddww.', '...ddddddddd.ww.', '..wwwwwwwwwwww..', '..wwwwwwwwwwww..'] },
    party: { y: -6, rows: ['.......ww.......', '.......dd.......', '......dwwd......', '......dddd......', '.....wwdddd.....', '.....dddwwd.....', '....dddddddd....'] },
    pot: { y: -5, rows: ['.....w.ww.w.....', '....wwwwwwww....', '...dddddddddd...', '....bbbbbbbb....', '...dddddddddd...', '....dddddddd....'] },
};

const Sprite = ({ rows, y = 0 }: { rows: string[], y?: number }) => (
    <>
        {rows.flatMap((row, rowIndex) => [...row].map((cell, x) => (
            cell === '.' ? null : <rect key={`${x}-${rowIndex}`} x={x} y={y + rowIndex} width="1" height="1" fill={COLORS[cell]} />
        )))}
    </>
);

export default function PixelAlien({ hat, className, onAnimationEnd }: PixelAlienProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 16 16"
            overflow="visible"
            shapeRendering="crispEdges"
            className={className}
            onAnimationEnd={onAnimationEnd}
        >
            <Sprite rows={HEAD} />
            <g className="eyes-open"><Sprite rows={EYES_OPEN} y={5} /></g>
            <g className="eyes-shut"><Sprite rows={EYES_SHUT} y={8} /></g>
            {hat && <Sprite rows={HATS[hat].rows} y={HATS[hat].y} />}
        </svg>
    );
}
