"use client"

import Background from '@/components/background/Background';
import './style.css';
import Main from '@/sections/Main';
import Loader from '@/sections/Loader';
import Sparkles from '@/components/sparkles/Sparkles';
import EasterEggs from '@/components/easter-eggs/EasterEggs';
import { useEffect, useState } from 'react';

const ENTERED_KEY = 'alien501:entered';

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(ENTERED_KEY)) setShowLoader(false);
  }, []);

  const onLoaderComplete = () => {
    sessionStorage.setItem(ENTERED_KEY, 'true');
    setShowLoader(false);
  }

  return (
    <>
    <Sparkles />
    <EasterEggs />
    <div className="container h-screen overflow-hidden relative z-10 select-none">
      <Background />
      {showLoader ? (
        <Loader onComplete={onLoaderComplete} />
      ) : (
        <Main />
      )}
    </div>
    </>
  );
}