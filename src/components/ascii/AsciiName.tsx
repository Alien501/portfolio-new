const GLYPHS: Record<string, string[]> = {
    A: [' ### ', '#   #', '#####', '#   #', '#   #'],
    E: ['#####', '#    ', '#### ', '#    ', '#####'],
    G: [' ####', '#    ', '#  ##', '#   #', ' ####'],
    H: ['#   #', '#   #', '#####', '#   #', '#   #'],
    I: ['###', ' # ', ' # ', ' # ', '###'],
    L: ['#    ', '#    ', '#    ', '#    ', '#####'],
    N: ['#   #', '##  #', '# # #', '#  ##', '#   #'],
    S: [' ####', '#    ', ' ### ', '    #', '#### '],
    V: ['#   #', '#   #', '#   #', ' # # ', '  #  '],
    0: [' ### ', '#   #', '#   #', '#   #', ' ### '],
    1: [' # ', '## ', ' # ', ' # ', '###'],
    5: ['#####', '#    ', '#### ', '    #', '#### '],
};

const ROWS = [0, 1, 2, 3, 4];

// Every letter is built out of itself
export default function AsciiName({ text }: { text: string }) {
    const art = ROWS
        .map(row => [...text].map(char => GLYPHS[char]?.[row].replaceAll('#', char) ?? '').join(' '))
        .join('\n');

    return (
        <>
            <span className="sr-only">{text}</span>
            <span className="ascii-name" aria-hidden="true">{art}</span>
        </>
    );
}
