export type Hat = 'cowboy' | 'santa' | 'party' | 'pot';

const OUTLINE = { fill: '#0b0c10', stroke: 'var(--color-primary-dark)', strokeWidth: 1.5 };

// Drawn for a head that fills a 64x64 viewBox
export default function MascotHat({ hat }: { hat: Hat }) {
    return (
        <g key={hat} className="mascot-hat" strokeLinejoin="round">
            {hat === 'party' && (
                <>
                    <path d="M32 -18L20 7h24z" {...OUTLINE} />
                    <path d="M26.5 -6.5l8.5 4M23.5 0l14.5 5" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="32" cy="-19" r="3.5" fill="#ffffff" />
                </>
            )}
            {hat === 'pot' && (
                <>
                    <ellipse cx="32" cy="-1" rx="14" ry="9" {...OUTLINE} />
                    <rect x="22" y="-12" width="20" height="4" rx="2" {...OUTLINE} />
                    <path d="M24 -12c0-5 4-5 4-2 0-5 6-5 6-1 0-4 6-3 6 3z" fill="#ffffff" />
                </>
            )}
            {hat === 'santa' && (
                <>
                    <path d="M14 6Q22 -20 53 -13Q44 -6 50 6Z" {...OUTLINE} />
                    <rect x="10" y="3" width="44" height="9" rx="4.5" fill="#ffffff" />
                    <circle cx="54" cy="-13" r="5" fill="#ffffff" />
                </>
            )}
            {hat === 'cowboy' && (
                <>
                    <path d="M19 9C19 -6 26 -9 32 -5C38 -9 45 -6 45 9Z" {...OUTLINE} />
                    <path d="M4 10Q32 20 60 10Q58 4 50 7Q32 12 14 7Q6 4 4 10Z" {...OUTLINE} />
                </>
            )}
        </g>
    );
}
