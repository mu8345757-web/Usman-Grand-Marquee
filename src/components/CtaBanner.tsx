import React from 'react';
import { CalendarDays, ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="contact"
      className="relative cta-gold-ribbon overflow-hidden py-7 sm:py-8"
      aria-label="Book Your Event Call to Action"
    >
      {/* Subtle layered silky gold wave highlights */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        aria-hidden="true"
      >
        <path
          d="M0 78C260 20 560 118 890 48C1130 -2 1320 52 1440 24V120H0V78Z"
          fill="#8c5f14"
          fillOpacity="0.24"
        />
        <path
          d="M0 24C340 82 640 8 1020 74C1210 106 1350 86 1440 62V0H0V24Z"
          fill="#fff5c8"
          fillOpacity="0.32"
        />
      </svg>

      <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <CalendarDays
            className="w-12 h-12 text-[#110c05] shrink-0"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display font-bold text-[26px] sm:text-[31px] leading-tight text-[#110c05]">
              Book Your Event Today!
            </h2>
            <p className="text-[14px] sm:text-[15.5px] font-medium text-[#211708]">
              Let us make your special day even more memorable.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBooking}
          className="px-7 py-3 rounded-full bg-[#0a0805] text-[#fffdf7] hover:bg-[#1a140c] transition-colors inline-flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(0,0,0,0.28)] cursor-pointer"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4 text-[#f5d980]" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
