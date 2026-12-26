import MascotHat, { Hat } from '../mascot/MascotHat';

type CartoonAlienProps = {
    hat: Hat | null,
    className: string,
    onAnimationEnd: (e: React.AnimationEvent) => void,
}

const INK = '#05060f';
const PAPER = '#e9ecef';

// 501 as a 1930s cartoon: noodle limbs, white gloves and pie-cut eyes
export default function CartoonAlien({ hat, className, onAnimationEnd }: CartoonAlienProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="100"
            viewBox="-4 0 72 112"
            overflow="visible"
            className={className}
            onAnimationEnd={onAnimationEnd}
        >
            <g fill="none" stroke={PAPER} strokeWidth="4" strokeLinecap="round">
                <path d="M26 82q-3 10-6 20" />
                <path d="M38 82q3 10 6 20" />
                <path d="M23 66q-14 2-15 14" />
                <path className="cartoon-wave" d="M41 66q16 2 19-12" />
            </g>
            <path d="M22 100q-14-2-15 8h17zM42 100q14-2 15 8h-17z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M22 60h20q5 14 0 25q-10 4-20 0q-5-11 0-25z" fill="#59616b" stroke={PAPER} strokeWidth="2.5" />
            <g fill="#ffffff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
                <path d="M8 78c-5 0-7 4-6 8 1 5 9 5 11 1 2-5 0-9-5-9z" />
                <path className="cartoon-wave" d="M55 55c-3-3-4-6-1-7 2 0 3 1 3 3-1-6-1-9 1-9s3 3 3 8c0-5 2-8 4-7s1 5 0 8c2-2 4-2 4 0 0 5-8 11-14 4z" />
            </g>
            <path d="M32 6C16 6 8 16 8 28c0 16 14 34 24 34s24-18 24-34C56 16 48 6 32 6z" fill={PAPER} stroke={INK} strokeWidth="3" />
            <g className="eyes-open">
                <ellipse cx="22" cy="31" rx="7.5" ry="11" transform="rotate(-14 22 31)" fill={INK} />
                <ellipse cx="42" cy="31" rx="7.5" ry="11" transform="rotate(14 42 31)" fill={INK} />
                <path d="M22 31l8-7 1 9zM42 31l8-7 1 9z" fill={PAPER} />
            </g>
            <path className="eyes-shut" d="M15 32q7 6 14 0M35 32q7 6 14 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M23 47q9 9 18 0M22 45.5l2 2.5M42 45.5l-2 2.5" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
            {hat && <MascotHat hat={hat} />}
        </svg>
    );
}
