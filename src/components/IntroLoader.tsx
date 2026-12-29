import React, { useEffect, useState } from 'react';
import { CrownIcon, GoldFloralSprig } from './GoldOrnament';

interface IntroLoaderProps {
  onFinish: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onFinish }) => {
  const [exiting, setExiting] = useState(false);

  const dismiss = () => {
    setExiting(true);
    window.setTimeout(onFinish, 520);
  };

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1950);

    const finishTimer = window.setTimeout(() => {
      onFinish();
    }, 2480);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] bg-[#050402] flex items-center justify-center overflow-hidden cursor-pointer select-none transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Warm golden spotlight backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(228,184,82,0.18) 0%, rgba(28,20,8,0.45) 38%, #050402 74%)',
        }}
      />

      {/* Corner botanical gold accents */}
      <GoldFloralSprig className="hidden sm:block absolute -left-8 bottom-0 w-[200px] opacity-40 animate-floral-sway origin-left" />
      <GoldFloralSprig flip className="hidden sm:block absolute -right-8 top-0 w-[200px] opacity-40 animate-floral-sway origin-right" />

      {/* Center Animated Emblem */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Expanding dual golden halo rings */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-[#e4b852]/45 animate-intro-ring pointer-events-none"
        />
        <span
          aria-hidden="true"
          style={{ animationDelay: '180ms' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#f9e294]/35 animate-intro-ring pointer-events-none"
        />

        {/* Animated Crown */}
        <div
          style={{ animationDelay: '100ms' }}
          className="animate-intro-crown drop-shadow-[0_0_24px_rgba(244,207,117,0.58)] mb-2"
        >
          <CrownIcon className="w-16 h-11 sm:w-20 sm:h-13" />
        </div>

        {/* Animated Brand Wordmark */}
        <div className="flex items-center gap-3 sm:gap-4">
          <span
            style={{ animationDelay: '360ms' }}
            className="w-10 sm:w-16 gold-line-left origin-right animate-intro-line"
            aria-hidden="true"
          />
          <h1
            style={{ animationDelay: '260ms' }}
            className="font-display font-bold text-[42px] sm:text-[58px] leading-none gold-text animate-intro-logo drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          >
            USMAN
          </h1>
          <span
            style={{ animationDelay: '360ms' }}
            className="w-10 sm:w-16 gold-line-right origin-left animate-intro-line"
            aria-hidden="true"
          />
        </div>

        {/* Sub-brand label */}
        <p
          style={{ animationDelay: '480ms' }}
          className="font-sans text-[12px] sm:text-[14px] font-semibold tracking-[0.38em] text-[#f5d980] mt-2 animate-intro-up"
        >
          GRAND MARQUEE
        </p>

        {/* Tagline */}
        <p
          style={{ animationDelay: '640ms' }}
          className="font-script text-[28px] sm:text-[34px] text-[#fff6df]/90 leading-none mt-2 animate-intro-up"
        >
          Celebrate in Style
        </p>

        {/* Fine gold progress bar */}
        <div className="w-44 sm:w-56 h-[2px] rounded-full bg-[#2a2112] overflow-hidden mt-6">
          <div className="h-full w-full bg-gradient-to-r from-[#b88326] via-[#fff0b3] to-[#e4b852] animate-intro-bar" />
        </div>
      </div>
    </div>
  );
};
