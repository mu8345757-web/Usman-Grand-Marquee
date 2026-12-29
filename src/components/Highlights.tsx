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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center">
            {HIGHLIGHTS.map(({ icon: Icon, line1, line2 }, idx) => (
              <div
                key={line1}
                className={`group flex flex-col items-center justify-center text-center px-3 py-3 sm:py-1.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                  idx > 0 ? 'lg:border-l lg:border-[#e4b852]/38' : ''
                } ${idx === HIGHLIGHTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <Icon
                  className="w-9 h-9 sm:w-10 sm:h-10 text-[#f6d67d] mb-2 drop-shadow-[0_0_12px_rgba(244,207,117,0.45)] transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="text-[14px] sm:text-[15px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fae296] transition-colors">
                  {line1}
                </span>
                {line2 && (
                  <span className="text-[14px] sm:text-[15px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fae296] transition-colors">
                    {line2}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <GoldWaveBottom className="h-[40px] sm:h-[54px] drop-shadow-[0_4px_16px_rgba(228,184,82,0.22)]" />
    </section>
  );
};
