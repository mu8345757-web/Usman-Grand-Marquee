import React, { useState } from 'react';
import { Crown } from 'lucide-react';

interface MarqueeHeroBackdropProps {
  /** 'home' frames the full building down to the marble steps; 'compact' frames the sign and upper facade cleanly in shorter subpage headers */
  variant?: 'home' | 'compact';
  /** Bottom fade target hex color matching the section below the hero */
  bottomFadeColor?: string;
}

const REAL_FACADE_SRC = '/assets/aistudio/image_d947e120.png';

export const MarqueeHeroBackdrop: React.FC<MarqueeHeroBackdropProps> = ({
  variant = 'compact',
  bottomFadeColor = '#060402',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#0a0805] via-[#1c150a] to-[#050402] flex items-center justify-end pr-24">
        <Crown className="w-28 h-28 text-[#e4b852]/20" aria-hidden="true" />
      </div>
    );
  }

  const isHome = variant === 'home';

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Mobile / Tablet full-bleed cover toned into the dark luxury theme */}
      <img
        src={REAL_FACADE_SRC}
        alt="Usman Grand Marquee real exterior building facade (756-1)"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`lg:hidden w-full h-full object-cover ${
          isHome ? 'object-[center_20%]' : 'object-[center_14%]'
        } brightness-[0.72] contrast-[1.04] saturate-[0.82]`}
      />

      {/* Desktop Layer 1: Full-width seamless twilight-toned ambient backdrop (eliminates any separate/cutout edge feeling) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[80%] overflow-hidden">
        <img
          src={REAL_FACADE_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_22%] scale-110 blur-[18px] brightness-[0.42] contrast-[1.06] saturate-[0.72]"
        />
      </div>

      {/* Desktop Layer 2: Crisp real building facade softly feathered into the dark-gold atmosphere */}
      <div
        className={`hidden lg:block absolute inset-y-0 overflow-hidden ${
          isHome
            ? 'right-0 xl:right-[2%] aspect-[1024/1125] h-full'
            : 'right-0 sm:right-[1%] lg:right-[3%] xl:right-[5%] aspect-[1.36/1] h-full'
        }`}
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 22%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 22%, black 88%, transparent 100%)',
        }}
      >
        <img
          src={REAL_FACADE_SRC}
          alt="Usman Grand Marquee real exterior building facade (756-1)"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={
            isHome
              ? 'absolute left-0 -top-[1.5%] w-full h-[138%] object-cover object-top brightness-[0.82] contrast-[1.04] saturate-[0.85] animate-hero-settle'
              : 'w-full h-full object-cover object-[center_12%] brightness-[0.78] contrast-[1.04] saturate-[0.82] animate-hero-settle'
          }
        />
      </div>

      {/* Subtle twilight-navy + warm amber atmospheric glaze so daytime sky blends smoothly into the dark gold theme */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,14,28,0.44) 0%, rgba(28,19,8,0.16) 52%, rgba(5,4,2,0.52) 100%)',
        }}
      />

      {/* Mobile dark scrim for clear headline legibility */}
      <div
        className="lg:hidden absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,3,2,0.68) 0%, rgba(4,3,2,0.74) 55%, rgba(4,3,2,0.86) 100%)',
        }}
      />

      {/* Desktop seamless left obsidian fade matching original luxury banners */}
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #040302 0%, #040302 35%, rgba(4,3,2,0.92) 44%, rgba(4,3,2,0.52) 54%, rgba(4,3,2,0.14) 66%, rgba(4,3,2,0.08) 84%, rgba(4,3,2,0.34) 100%)',
        }}
      />

      {/* Subtle bottom vignette + warm golden ambient glow blending cleanly into the gold wave divider */}
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background:
            isHome
              ? `linear-gradient(0deg, ${bottomFadeColor} 0%, rgba(228,184,82,0.12) 28%, rgba(5,4,2,0) 100%)`
              : `linear-gradient(0deg, ${bottomFadeColor} 0%, rgba(5,4,2,0.4) 52%, rgba(5,4,2,0) 100%)`,
        }}
      />
    </div>
  );
};
