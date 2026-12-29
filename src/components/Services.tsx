import React, { useState } from 'react';
import { Gift, Briefcase, Users } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data';
import {
  GoldWaveTop,
  GoldFloralSprig,
  SectionCrownDivider,
  WeddingRingsIcon,
} from './GoldOrnament';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

const ServiceIcon: React.FC<{ type: ServiceItem['icon'] }> = ({ type }) => {
  switch (type) {
    case 'rings':
      return <WeddingRingsIcon className="w-10 h-8 shrink-0" />;
    case 'gift':
      return <Gift className="w-8 h-8 text-[#f2cb6e] shrink-0" strokeWidth={1.8} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className="w-8 h-8 text-[#f2cb6e] shrink-0" strokeWidth={1.8} aria-hidden="true" />;
    default:
      return <Users className="w-8 h-8 text-[#f2cb6e] shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  }
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="relative bg-[#050402] overflow-hidden">
      <GoldWaveTop className="h-[46px] sm:h-[62px] drop-shadow-[0_-4px_16px_rgba(228,184,82,0.26)]" />

      <div
        className="relative pt-2 pb-16 sm:pb-20"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 50% 18%, rgba(228,184,82,0.08) 0%, #080604 60%, #050402 100%)',
        }}
      >
        {/* Decorative golden floral sprigs framing far edges */}
        <GoldFloralSprig className="hidden lg:block absolute -left-8 top-4 w-[195px] opacity-70 animate-floral-sway origin-left" />
        <GoldFloralSprig flip className="hidden lg:block absolute -right-8 top-0 w-[215px] opacity-75 animate-floral-sway origin-right" />

        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionCrownDivider
            scriptTitle="Our Services"
            subtitle="We offer a wide range of services to make your event perfect."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group text-left rounded-xl overflow-hidden bg-[#0a0806] border-[1.5px] border-[#e4b852]/75 hover:border-[#fff0b3] transition-all duration-200 hover:-translate-y-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_16px_rgba(228,184,82,0.12)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.7),0_0_24px_rgba(244,207,117,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294] cursor-pointer flex flex-col"
              >
                {/* Top Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#140f08]">
                  {!failedImages[service.id] ? (
                    <img
                      src={service.image}
                      alt={service.fullTitle}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1f170a] to-[#0b0805]">
                      <ServiceIcon type={service.icon} />
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#080604] to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Bottom Dark Label Bar with Gold Icon */}
                <div className="flex items-center justify-center gap-3.5 px-4 py-3.5 bg-[#070503] border-t border-[#e4b852]/38 flex-1">
                  <div className="drop-shadow-[0_0_8px_rgba(244,207,117,0.35)] transition-transform duration-200 group-hover:scale-110">
                    <ServiceIcon type={service.icon} />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-[15px] font-semibold text-[#fffdf7] group-hover:text-[#f9e294] transition-colors">
                      {service.titleLine1}
                    </span>
                    <span className="block text-[15px] font-semibold text-[#fffdf7] group-hover:text-[#f9e294] transition-colors">
                      {service.titleLine2}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
