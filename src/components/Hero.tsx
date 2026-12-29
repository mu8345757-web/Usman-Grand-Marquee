import React from 'react';
import { Calendar, Play, ArrowRight } from 'lucide-react';
import { CrownIcon, GoldFloralSprig } from './GoldOrnament';
import { MarqueeHeroBackdrop } from './MarqueeHeroBackdrop';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenVideo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenVideo }) => {
  return (
    <section
      id="home"
      className="relative bg-[#050402] overflow-hidden min-h-[540px] lg:min-h-[630px] flex items-center"
    >
      <MarqueeHeroBackdrop variant="home" bottomFadeColor="#050402" />

      {/* Delicate Golden Floral Sprigs on the far left edge matching the reference */}
      <GoldFloralSprig className="hidden md:block absolute -left-8 top-10 w-[190px] opacity-85 animate-floral-sway origin-left" />
      <GoldFloralSprig className="hidden md:block absolute -left-10 bottom-8 w-[180px] opacity-65 rotate-[18deg] animate-floral-sway origin-left" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-[540px] flex flex-col items-center text-center">
          <p
            style={{ animationDelay: '60ms' }}
            className="font-script text-[48px] sm:text-[62px] leading-[0.9] gold-text drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] mb-1 animate-intro-up"
          >
            Welcome to
          </p>

          <h1
            className="font-display font-bold leading-[1.05] tracking-[-0.01em] text-[#fffdf7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] animate-intro-up"
            style={{
              fontSize: 'clamp(2.5rem, 4.7vw, 4.1rem)',
              textWrap: 'balance',
              animationDelay: '180ms',
            }}
          >
            Usman Grand{' '}
            <span className="block gold-text-soft">Marquee</span>
          </h1>

          {/* Small Gold Crown Divider */}
          <div className="flex items-center justify-center gap-3 w-48 my-4" aria-hidden="true">
            <span
              style={{ animationDelay: '300ms' }}
              className="flex-1 gold-line-left origin-right animate-intro-line"
            />
            <CrownIcon className="w-7 h-4 shrink-0 animate-crown-float" />
            <span
              style={{ animationDelay: '300ms' }}
              className="flex-1 gold-line-right origin-left animate-intro-line"
            />
          </div>

          <p
            style={{ animationDelay: '380ms' }}
            className="font-display italic text-[19px] sm:text-[22px] text-[#fff6df] tracking-[0.01em] mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] animate-intro-up"
          >
            Your Dream Event, Our Grand Hospitality
          </p>

          <p
            style={{ animationDelay: '480ms' }}
            className="text-[14px] sm:text-[15px] leading-[1.6] text-[#ebe3d2]/90 max-w-[430px] mb-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] animate-intro-up"
          >
            Make your special moments unforgettable with our luxurious marquee, elegant setup and excellent service.
          </p>

          <div
            style={{ animationDelay: '580ms' }}
            className="flex flex-wrap items-center justify-center gap-3.5 animate-intro-up"
          >
            <button
              type="button"
              onClick={onOpenBooking}
              className="gold-btn px-6 py-3 rounded-full inline-flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Your Event</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenVideo}
              className="px-6 py-3 rounded-full border border-[#e4b852]/80 bg-[#0b0805]/70 backdrop-blur-sm text-[#fffdf7] hover:bg-[#e4b852]/15 hover:border-[#f9e294] transition-all duration-150 inline-flex items-center gap-2.5 text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-[#fffdf7] text-[#050402] inline-flex items-center justify-center pl-0.5">
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
