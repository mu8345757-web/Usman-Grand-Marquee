import React, { useState } from 'react';
import { ArrowRight, Crown } from 'lucide-react';
import { IMAGES } from '../data';
import { GoldFloralSprig, WeddingRingsIcon } from './GoldOrnament';

interface AboutProps {
  onLearnMore: () => void;
}

export const About: React.FC<AboutProps> = ({ onLearnMore }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative py-12 sm:py-16 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 65% 80% at 24% 50%, rgba(228,184,82,0.08) 0%, #050402 68%)',
      }}
    >
      {/* Subtle botanical gold foliage on the right edge */}
      <GoldFloralSprig flip className="hidden lg:block absolute right-0 top-1 w-[245px] opacity-80 animate-floral-sway origin-right" />
      <GoldFloralSprig flip className="hidden lg:block absolute right-14 -bottom-10 w-[205px] opacity-65 -rotate-12" />

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Gold-framed banquet hall photograph */}
          <div className="lg:col-span-6">
            <div className="group rounded-2xl overflow-hidden border-[1.5px] border-[#e4b852]/80 shadow-[0_0_28px_rgba(228,184,82,0.22),0_16px_40px_rgba(0,0,0,0.65)] bg-[#0b0805] aspect-[16/9]">
              {!imgFailed ? (
                <img
                  src={IMAGES.banquetHall}
                  alt="Usman Grand Marquee banquet hall interior with crystal chandeliers and floral centerpieces"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161108] to-[#080604] gap-2">
                  <Crown className="w-10 h-10 text-[#e4b852]/50" />
                  <span className="text-sm text-[#e4b852]/70">Grand Banquet Hall</span>
                </div>
              )}
            </div>
          </div>

          {/* Middle: About Us Copy */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <h2 className="font-script text-[46px] sm:text-[50px] leading-none gold-text shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                About Us
              </h2>
              <span className="w-20 sm:w-28 gold-line-right" aria-hidden="true" />
            </div>

            <h3 className="font-display font-bold text-[24px] sm:text-[27px] leading-tight text-[#fffdf7]">
              Usman Grand Marquee
            </h3>

            <p className="text-[14px] sm:text-[15px] leading-[1.62] text-[#ece4d4]/92">
              We are committed to make your wedding, parties, and all special occasions memorable with our world-class arrangements and warm hospitality.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onLearnMore}
                className="gold-btn px-7 py-2.5 rounded-full inline-flex items-center gap-2 text-[13.5px] font-bold cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Tilted Decorative Script & Wedding Rings */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center animate-crown-float">
            <p className="font-script text-[46px] leading-[0.88] gold-text -rotate-12 drop-shadow-[0_2px_14px_rgba(228,184,82,0.38)]">
              Celebrate
              <span className="block">in Style</span>
            </p>
            <WeddingRingsIcon className="w-16 h-12 mt-3 drop-shadow-[0_4px_14px_rgba(244,207,117,0.35)]" />
          </div>
        </div>
      </div>
    </section>
  );
};
