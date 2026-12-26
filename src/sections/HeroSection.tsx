"use client";

import gsap from 'gsap';
import './HeroSection.css';
import { useEffect, useRef, useState } from 'react';
import { SplitText } from 'gsap/SplitText'
import Clock from '@/components/clock';
import Mascot from '@/components/mascot/Mascot';
import HoomanStatus from '@/components/status/HoomanStatus';
import AsciiName from '@/components/ascii/AsciiName';
import AsciiPlanet from '@/components/ascii/AsciiPlanet';
import PixelRoom from '@/components/pixel/PixelRoom';
import { launchSpaceMode } from '@/lib/alien';
import { requestVisualMode, useVisualMode, VisualMode } from '@/lib/visualMode';
import { unlockSecret } from '@/lib/secrets';
import { getNewYear } from '@/lib/season';
import { useSeason } from '@/lib/useSeason';

gsap.registerPlugin(SplitText);

const MODE_CLICKS: { clicks: number, mode: VisualMode }[] = [
    { clicks: 8, mode: 'ascii' },
    { clicks: 5, mode: 'pixel' },
    { clicks: 3, mode: 'cartoon' },
];
const CLICK_PAUSE_MS = 500;

export default function HeroSection() {
    const heroTexts = ['ALIEN501', 'VIGNESH'];
    const [heroText, setHeroText] = useState<number>(0);
    const heroTextRef = useRef<HTMLParagraphElement | null>(null);
    const clickCountRef = useRef(0);
    const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const visualMode = useVisualMode();
    const { newYear } = useSeason();
    const tagline = newYear ? `HELLO ${getNewYear()}` : 'SOFTWARE DEVELOPER';

    const onHeroTextClicked = () => {
        // Quick clicks add up, and the total picks the mode once they stop, so 8 doesn't trip 3 and 5 on the way
        clickCountRef.current += 1;
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
        clickTimeoutRef.current = setTimeout(() => {
            const match = MODE_CLICKS.find(({ clicks }) => clickCountRef.current >= clicks);
            clickCountRef.current = 0;
            if (!match) return;

            setHeroText(0);
            requestVisualMode(match.mode);
        }, CLICK_PAUSE_MS);

        setHeroText(prev => (prev + 1) % 2);
        unlockSecret('name');
    }

    useEffect(() => () => {
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    }, []);

    useEffect(() => {
        if(heroTextRef.current) {
            gsap.timeline().fromTo(heroTextRef.current, {
                scale: 0
            }, {
                scale: .95,
                ease: 'back.out(1.7)',
                duration: .4
            }).fromTo('.hero-tag-text', {
                opacity: 0,
            }, {
                opacity: 1
            }, '-0')
        }
    }, [heroText]);

    return(
        <div className="hero-inner h-full flex justify-center items-center text-center relative">
            <span className="hero-twinkle" style={{ top: '24%', left: '16%' }} aria-hidden="true" onClick={launchSpaceMode}>✦</span>
            <span className="hero-twinkle hero-twinkle-small" style={{ top: '30%', right: '18%', animationDelay: '1.1s' }} aria-hidden="true" onClick={launchSpaceMode}>✧</span>
            <span className="hero-twinkle hero-twinkle-small" style={{ bottom: '26%', left: '24%', animationDelay: '2s' }} aria-hidden="true" onClick={launchSpaceMode}>✦</span>
            <Mascot />
            {visualMode === 'cartoon' && <span className="cartoon-burst" aria-hidden="true" />}
            {visualMode === 'pixel' && <PixelRoom />}
            {visualMode === 'ascii' && <AsciiPlanet />}
            <div className="bg-white/0 relative overflow-hidden hero-text-wrapper">
                <div className='hero-fake-name cursor-pointer' onClick={onHeroTextClicked}>
                    <p ref={heroTextRef} className="hero-name font-display cursor-pointer lg:text-8xl text-4xl z-10">
                        {visualMode === 'ascii' ? <AsciiName text={heroTexts[heroText]} /> : heroTexts[heroText]}
                    </p>
                </div>
                <p className="font-doto hero-tag-text font-semibold text-xl tracking-wide text-shadow bg-gradient-to-t from-primary-light to-primary-dark bg-clip-text text-transparent">
                    {heroText == 0? tagline: "!Normal Hooman Being"}
                </p>
                <div className='w-full h-[40px] flex items-center justify-center'>
                    <Clock />
                </div>
                <HoomanStatus />
            </div>
        </div>
    )
}