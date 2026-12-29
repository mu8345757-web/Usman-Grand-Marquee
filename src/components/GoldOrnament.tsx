import React from 'react';

export const CrownIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-4' }) => (
  <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ugm-crown-grad" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fff4be" />
        <stop offset="50%" stopColor="#e6b850" />
        <stop offset="100%" stopColor="#a7721b" />
      </linearGradient>
    </defs>
    <path
      d="M8 31L4 12L19 21L32 5L45 21L60 12L56 31H8Z"
      fill="url(#ugm-crown-grad)"
    />
    <rect x="9" y="33.5" width="46" height="4" rx="2" fill="url(#ugm-crown-grad)" />
    <circle cx="4" cy="10" r="2.6" fill="#fff4be" />
    <circle cx="32" cy="3.6" r="3" fill="#fff4be" />
    <circle cx="60" cy="10" r="2.6" fill="#fff4be" />
    <circle cx="21" cy="24.5" r="2" fill="#4f3306" />
    <circle cx="32" cy="21.5" r="2.4" fill="#4f3306" />
    <circle cx="43" cy="24.5" r="2" fill="#4f3306" />
  </svg>
);

export const WeddingRingsIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ugm-ring-grad" x1="0" y1="0" x2="64" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fff0b3" />
        <stop offset="50%" stopColor="#e4b852" />
        <stop offset="100%" stopColor="#a9751d" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="28" r="13" stroke="url(#ugm-ring-grad)" strokeWidth="4.2" />
    <circle cx="40" cy="28" r="13" stroke="url(#ugm-ring-grad)" strokeWidth="4.2" />
    <path d="M35 12L40 6L45 12L40 16L35 12Z" fill="#fff1b8" />
    <path d="M24 9L24 5M19 10L16 7M29 10L32 7" stroke="#f6d881" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const LogoMark: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="inline-flex flex-col items-center leading-none select-none shrink-0">
    <CrownIcon className={compact ? 'w-7 h-4 mb-0.5' : 'w-8 h-5 mb-0.5'} />
    <div className="flex items-center gap-2">
      <span className="w-5 h-px bg-gradient-to-r from-transparent to-[#e4b852]/80" aria-hidden="true" />
      <span
        className={`font-display font-bold tracking-[0.06em] gold-text whitespace-nowrap ${
          compact ? 'text-[17px]' : 'text-[21px]'
        }`}
      >
        USMAN
      </span>
      <span className="w-5 h-px bg-gradient-to-l from-transparent to-[#e4b852]/80" aria-hidden="true" />
    </div>
    <span className="text-[8.5px] font-sans font-medium tracking-[0.22em] text-[#f0cf7b] mt-0.5 whitespace-nowrap">
      GRAND MARQUEE
    </span>
  </div>
);

export const GoldFloralSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-floral-line" x1="0" y1="0" x2="220" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f5d980" stopOpacity="0.65" />
        <stop offset="60%" stopColor="#d39e38" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#8c6216" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <path
      d="M-10 250C40 205 66 156 96 104C116 68 148 36 188 18"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1.6"
    />
    <path
      d="M12 212C54 202 88 216 114 240C84 244 46 236 12 212Z"
      fill="#d39e38"
      fillOpacity="0.16"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1.1"
    />
    <path
      d="M44 172C86 154 128 164 156 186C122 198 78 196 44 172Z"
      fill="#e6b850"
      fillOpacity="0.12"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1.1"
    />
    <path
      d="M74 134C48 100 44 64 56 32C82 54 90 92 74 134Z"
      fill="#d39e38"
      fillOpacity="0.14"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1.1"
    />
    <path
      d="M104 96C140 82 174 88 202 108C174 122 134 122 104 96Z"
      fill="#f3d47c"
      fillOpacity="0.11"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1.1"
    />
    <path
      d="M132 62C116 32 118 8 134 -6C148 16 152 40 132 62Z"
      fill="#d39e38"
      fillOpacity="0.12"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1"
    />
    <path
      d="M28 140C10 116 2 88 8 62C28 84 36 112 28 140Z"
      fill="#e6b850"
      fillOpacity="0.13"
      stroke="url(#ugm-floral-line)"
      strokeWidth="1"
    />
    <circle cx="152" cy="144" r="3" fill="#f6d984" fillOpacity="0.4" />
    <circle cx="96" cy="52" r="2.2" fill="#f6d984" fillOpacity="0.35" />
    <circle cx="176" cy="64" r="2" fill="#f6d984" fillOpacity="0.35" />
  </svg>
);

export const GoldWaveTop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1440 72"
    preserveAspectRatio="none"
    className={`w-full block ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-wave-edge-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9c6c18" stopOpacity="0.55" />
        <stop offset="18%" stopColor="#f9e294" stopOpacity="0.98" />
        <stop offset="48%" stopColor="#e4b852" stopOpacity="0.92" />
        <stop offset="82%" stopColor="#fff0b6" stopOpacity="0.98" />
        <stop offset="100%" stopColor="#9c6c18" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    <path
      d="M0 44C210 2 390 12 640 42C900 72 1170 46 1440 4V72H0V44Z"
      fill="#080604"
    />
    <path
      d="M0 44C210 2 390 12 640 42C900 72 1170 46 1440 4"
      stroke="url(#ugm-wave-edge-1)"
      strokeWidth="3.2"
      fill="none"
    />
    <path
      d="M0 51C215 10 398 21 645 50C902 79 1172 54 1440 12"
      stroke="url(#ugm-wave-edge-1)"
      strokeWidth="1"
      strokeOpacity="0.35"
      fill="none"
    />
  </svg>
);

export const GoldWaveBottom: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1440 64"
    preserveAspectRatio="none"
    className={`w-full block ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-wave-edge-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8c6014" stopOpacity="0.5" />
        <stop offset="22%" stopColor="#f8df90" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#c8922d" stopOpacity="0.85" />
        <stop offset="85%" stopColor="#fff1ba" stopOpacity="0.98" />
        <stop offset="100%" stopColor="#8c6014" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    <path
      d="M0 10C260 56 540 58 810 28C1060 2 1260 12 1440 40V0H0V10Z"
      fill="#080604"
    />
    <path
      d="M0 10C260 56 540 58 810 28C1060 2 1260 12 1440 40"
      stroke="url(#ugm-wave-edge-2)"
      strokeWidth="2.8"
      fill="none"
    />
  </svg>
);

export const SectionCrownDivider: React.FC<{ scriptTitle: string; subtitle?: string }> = ({
  scriptTitle,
  subtitle,
}) => (
  <div className="flex flex-col items-center text-center mb-10">
    <CrownIcon className="w-8 h-5 mb-2 drop-shadow-[0_0_10px_rgba(244,210,115,0.45)]" />
    <div className="flex items-center justify-center gap-4 w-full max-w-xl">
      <span className="flex-1 gold-line-left" aria-hidden="true" />
      <h2 className="font-script text-[42px] sm:text-[50px] leading-none gold-text px-2 shrink-0">
        {scriptTitle}
      </h2>
      <span className="flex-1 gold-line-right" aria-hidden="true" />
    </div>
    {subtitle && (
      <p className="text-[14px] sm:text-[15px] text-[#f4efe4]/90 mt-2 max-w-lg">
        {subtitle}
      </p>
    )}
  </div>
);

export const LaurelWreathBranch: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = 'w-6 h-12',
}) => (
  <svg
    viewBox="0 0 36 68"
    fill="none"
    className={`${flip ? '-scale-x-100' : ''} ${className} shrink-0`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-laurel" x1="0" y1="0" x2="36" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fff0b3" />
        <stop offset="55%" stopColor="#e4b852" />
        <stop offset="100%" stopColor="#9b6a18" />
      </linearGradient>
    </defs>
    <path
      d="M28 62C12 52 8 34 16 14C19 8 22 4 26 2"
      stroke="url(#ugm-laurel)"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M22 57C14 57 9 54 6 49C12 49 18 51 22 57Z" fill="url(#ugm-laurel)" />
    <path d="M16 47C8 46 3 41 2 35C8 36 13 40 16 47Z" fill="url(#ugm-laurel)" />
    <path d="M13 36C6 34 2 28 3 22C8 24 12 29 13 36Z" fill="url(#ugm-laurel)" />
    <path d="M14 25C8 21 6 15 8 10C12 13 15 18 14 25Z" fill="url(#ugm-laurel)" />
    <path d="M19 14C15 10 15 5 18 2C21 5 21 10 19 14Z" fill="url(#ugm-laurel)" />
    <path d="M22 52C26 48 29 43 29 37C24 41 21 46 22 52Z" fill="url(#ugm-laurel)" />
    <path d="M17 41C22 37 25 32 25 27C20 30 17 35 17 41Z" fill="url(#ugm-laurel)" />
    <path d="M16 29C21 26 25 21 26 16C20 18 17 23 16 29Z" fill="url(#ugm-laurel)" />
  </svg>
);

export const GoldFlourishLine: React.FC<{ className?: string; flip?: boolean }> = ({
  className = 'w-40 h-7',
  flip = false,
}) => (
  <svg
    viewBox="0 0 200 36"
    fill="none"
    className={`${flip ? '-scale-y-100' : ''} ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-flourish" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e4b852" stopOpacity="0" />
        <stop offset="28%" stopColor="#f5d980" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#fff1b8" stopOpacity="1" />
        <stop offset="72%" stopColor="#e4b852" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#e4b852" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M6 26C36 26 52 8 84 12C94 13 96 22 89 24C84 25 80 20 84 16"
      stroke="url(#ugm-flourish)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M194 26C164 26 148 8 116 12C106 13 104 22 111 24C116 25 120 20 116 16"
      stroke="url(#ugm-flourish)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M91 12C96 5 104 5 109 12"
      stroke="url(#ugm-flourish)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="100" cy="18" r="2" fill="#fff0b6" />
  </svg>
);

export const GoldRibbonDivider: React.FC<{ className?: string }> = ({ className = 'h-[42px] sm:h-[58px]' }) => (
  <svg
    viewBox="0 0 1440 72"
    preserveAspectRatio="none"
    className={`w-full block ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-ribbon-solid" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f3d172" />
        <stop offset="28%" stopColor="#be8724" />
        <stop offset="56%" stopColor="#fce499" />
        <stop offset="82%" stopColor="#b57e1d" />
        <stop offset="100%" stopColor="#f2ce6d" />
      </linearGradient>
      <linearGradient id="ugm-ribbon-hi" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fff4be" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#e6b850" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#fff4be" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <path
      d="M0 12C220 58 480 68 780 34C1080 2 1280 8 1440 28V52C1270 30 1070 22 775 50C470 76 215 68 0 28V12Z"
      fill="url(#ugm-ribbon-solid)"
    />
    <path
      d="M0 12C220 58 480 68 780 34C1080 2 1280 8 1440 28"
      stroke="url(#ugm-ribbon-hi)"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M0 28C215 68 470 76 775 50C1070 22 1270 30 1440 52"
      stroke="#5c3a06"
      strokeOpacity="0.6"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

export const BrushUnderline: React.FC<{ className?: string }> = ({ className = 'w-44 h-4' }) => (
  <svg viewBox="0 0 220 20" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="ugm-brush" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fae296" />
        <stop offset="55%" stopColor="#e0ad43" />
        <stop offset="100%" stopColor="#9f6d17" stopOpacity="0.25" />
      </linearGradient>
    </defs>
    <path
      d="M6 15C58 5 130 3 214 9C144 9 72 12 12 18L6 15Z"
      fill="url(#ugm-brush)"
    />
  </svg>
);

export const GoldArchDivider: React.FC<{ className?: string }> = ({ className = 'h-[40px] sm:h-[52px]' }) => (
  <svg
    viewBox="0 0 1440 60"
    preserveAspectRatio="none"
    className={`w-full block ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-arch-gold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#b58021" stopOpacity="0.8" />
        <stop offset="25%" stopColor="#f9e294" stopOpacity="1" />
        <stop offset="50%" stopColor="#fff4be" stopOpacity="1" />
        <stop offset="75%" stopColor="#f2ce6d" stopOpacity="1" />
        <stop offset="100%" stopColor="#b58021" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    <path d="M0 54Q720 -18 1440 54V60H0V54Z" fill="#070503" />
    <path d="M0 54Q720 -18 1440 54" stroke="url(#ugm-arch-gold)" strokeWidth="3.5" fill="none" />
  </svg>
);
