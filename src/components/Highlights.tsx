import React from 'react';
import { Gem, Users, ConciergeBell, Snowflake, ShieldCheck } from 'lucide-react';
import { GoldWaveTop, GoldWaveBottom } from './GoldOrnament';

const HIGHLIGHTS = [
  { icon: Gem, line1: 'Luxurious', line2: 'Setup' },
  { icon: Users, line1: 'Professional', line2: 'Staff' },
  { icon: ConciergeBell, line1: 'Delicious', line2: 'Food' },
  { icon: Snowflake, line1: 'AC Facility', line2: '' },
  { icon: ShieldCheck, line1: 'Safe & Secure', line2: '' },
];

export const Highlights: React.FC = () => {
  return (
    <section className="relative -mt-10 sm:-mt-14 z-20" aria-label="Venue Highlights">
      <GoldWaveTop className="h-[48px] sm:h-[64px] drop-shadow-[0_-4px_18px_rgba(228,184,82,0.3)]" />

      <div
        className="relative py-5 sm:py-6 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 70% 130% at 50% 50%, rgba(40,29,12,0.96) 0%, #090704 58%, #060402 100%)',
        }}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-stretch gap-y-2 lg:gap-y-0">
            {HIGHLIGHTS.map(({ icon: Icon, line1, line2 }, idx) => (
              <div
                key={line1}
                className={`group relative flex flex-col items-center justify-center text-center px-3 py-4 sm:py-3.5 mx-1 rounded-xl border border-transparent hover:border-[#f9e294]/60 hover:bg-gradient-to-b hover:from-[#e4b852]/20 hover:via-[#e4b852]/10 hover:to-transparent hover:shadow-[0_0_26px_rgba(228,184,82,0.24)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer ${
                  idx > 0 ? 'lg:before:content-[""] lg:before:absolute lg:before:-left-1 lg:before:top-4 lg:before:bottom-4 lg:before:w-px lg:before:bg-[#e4b852]/35' : ''
                } ${idx === HIGHLIGHTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-transparent group-hover:bg-[#e4b852]/18 border border-transparent group-hover:border-[#f9e294]/50 group-hover:shadow-[0_0_22px_rgba(244,207,117,0.48)] flex items-center justify-center mb-2 transition-all duration-300">
                  <Icon
                    className="w-8 h-8 sm:w-9 sm:h-9 text-[#f6d67d] drop-shadow-[0_0_12px_rgba(244,207,117,0.42)] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#fff3be]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors duration-300">
                  {line1}
                </span>
                {line2 && (
                  <span className="text-[14px] sm:text-[15px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors duration-300">
                    {line2}
                  </span>
                )}
                {/* Expanding gold underline bar on hover */}
                <span
                  aria-hidden="true"
                  className="mt-2 h-[2px] w-0 group-hover:w-10 rounded-full bg-gradient-to-r from-transparent via-[#f9e294] to-transparent transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <GoldWaveBottom className="h-[40px] sm:h-[54px] drop-shadow-[0_4px_16px_rgba(228,184,82,0.22)]" />
    </section>
  );
};
