const SOUND_KEY = 'alien501:sound';

type Note = [frequency: number, seconds: number];

const SOUNDS: Record<'click' | 'on' | 'secret', Note[]> = {
    click: [[440, 0.04]],
    on: [[330, 0.07], [494, 0.07], [659, 0.1]],
    secret: [[523, 0.07], [659, 0.07], [784, 0.07], [1047, 0.16]],
};

let audio: AudioContext | null = null;

export const isSoundOn = () => localStorage.getItem(SOUND_KEY) === 'on';

export const setSoundOn = (isOn: boolean) => {
    localStorage.setItem(SOUND_KEY, isOn ? 'on' : 'off');
}

// Sounds belong to pixel mode, and only once the visitor has asked for them
export const playSound = (name: keyof typeof SOUNDS) => {
    if (!isSoundOn() || !document.documentElement.classList.contains('pixel-mode')) return;

    audio ??= new AudioContext();
    audio.resume();

    let time = audio.currentTime;
    for (const [frequency, seconds] of SOUNDS[name]) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = 'square';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.03, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + seconds);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(time);
        oscillator.stop(time + seconds);

        time += seconds;
    }
}
