import React, { useState } from 'react';
import { ArrowRight, Gift, Briefcase, Users } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data';
import {
  CrownIcon,
  GoldWaveTop,
  GoldFloralSprig,
  WeddingRingsIcon,
} from './GoldOrnament';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

const ServiceIcon: React.FC<{ type: ServiceItem['icon'] }> = ({ type }) => {
  switch (type) {
    case 'rings':
      return <WeddingRingsIcon className="w-9 h-7 shrink-0" />;
    case 'gift':
      return (
        <Gift
          className="w-7 h-7 text-[#f5cf72] shrink-0 fill-[#e4b852]/22"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
    case 'briefcase':
      return (
        <Briefcase
          className="w-7 h-7 text-[#f5cf72] shrink-0 fill-[#e4b852]/22"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
    default:
      return (
        <Users
          className="w-7 h-7 text-[#f5cf72] shrink-0 fill-[#e4b852]/22"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
  }
};

const SPARKLES = [
  { left: '16%', top: '12%', size: 3, delay: '0s', duration: '3.4s' },
  { left: '22%', top: '20%', size: 2, delay: '1.1s', duration: '4.2s' },
  { left: '28%', top: '9%', size: 2.5, delay: '0.6s', duration: '3.8s' },
  { left: '72%', top: '10%', size: 2, delay: '1.4s', duration: '4.1s' },
  { left: '79%', top: '19%', size: 3, delay: '0.3s', duration: '3.5s' },
  { left: '84%', top: '13%', size: 2, delay: '1.9s', duration: '4.6s' },
  { left: '88%', top: '26%', size: 2.5, delay: '0.9s', duration: '3.9s' },
  { left: '14%', top: '86%', size: 2.5, delay: '0.7s', duration: '4.0s' },
  { left: '24%', top: '92%', size: 2, delay: '1.6s', duration: '3.6s' },
  { left: '78%', top: '90%', size: 2.5, delay: '0.4s', duration: '4.3s' },
  { left: '86%', top: '84%', size: 2, delay: '1.2s', duration: '3.7s' },
];

const GoldSilkRibbon: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => {
  const gradId = flip ? 'ugm-svc-ribbon-bl' : 'ugm-svc-ribbon-tr';
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      className={`pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="360" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8d6116" stopOpacity="0" />
          <stop offset="35%" stopColor="#d9a53e" stopOpacity="0.62" />
          <stop offset="68%" stopColor="#fff0b5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#a9751d" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M0 132C95 96 170 40 278 24C316 18 342 22 360 28"
        stroke={`url(#${gradId})`}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M36 146C128 112 212 68 302 44C328 37 346 38 360 40"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeOpacity="0.65"
      />
      <path
        d="M78 148C178 96 250 38 360 4"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeOpacity="0.48"
      />
    </svg>
  );
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="relative bg-[#050402] overflow-hidden">
      <GoldWaveTop className="h-[46px] sm:h-[62px] drop-shadow-[0_-4px_16px_rgba(228,184,82,0.26)]" />

      <div
        className="relative pt-4 pb-16 sm:pt-6 sm:pb-24"
        style={{
          background:
            'radial-gradient(ellipse 62% 52% at 50% 14%, rgba(228,184,82,0.14) 0%, rgba(16,12,6,0.92) 48%, #040302 100%)',
        }}
      >
        {/* Corner golden silk wave ribbons & floral botanical sprigs */}
        <GoldFloralSprig className="hidden md:block absolute -left-8 -top-4 w-[210px] opacity-85 animate-floral-sway origin-top-left" />
        <GoldSilkRibbon className="hidden md:block absolute -right-4 -top-6 w-[290px] lg:w-[340px] opacity-85" />
        <GoldSilkRibbon flip className="hidden md:block absolute -left-6 -bottom-4 w-[280px] lg:w-[320px] opacity-78" />
        <GoldFloralSprig flip className="hidden md:block absolute -right-8 bottom-0 w-[190px] opacity-75 animate-floral-sway origin-bottom-right" />

        {/* Ambient floating golden dust sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {SPARKLES.map((s, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#fff1b8] animate-gold-twinkle"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                boxShadow: '0 0 8px 2px rgba(244,207,117,0.65)',
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Ornate Reference-Matched Header */}
          <div className="flex flex-col items-center text-center mb-11 sm:mb-13">
            <div className="relative mb-2">
              <span
                className="absolute -inset-4 rounded-full bg-[#e4b852]/20 blur-xl pointer-events-none"
                aria-hidden="true"
              />
              <CrownIcon className="relative w-11 h-7 sm:w-12 sm:h-8 drop-shadow-[0_0_16px_rgba(249,226,148,0.62)] animate-crown-float" />
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-6 w-full max-w-[780px]">
              {/* Left luminous line */}
              <div className="relative flex-1 h-[1.5px] bg-gradient-to-r from-transparent via-[#e4b852]/70 to-[#fff2b8]">
                <span
                  className="absolute right-[18%] top-1/2 -translate-y-1/2 w-10 h-2 rounded-full bg-[#fff3c2]/70 blur-[4px]"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-display italic font-semibold tracking-[0.01em] text-[42px] sm:text-[56px] lg:text-[62px] leading-[1.04] shrink-0 drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
                <span className="text-[#fffdf7]">Our </span>
                <span className="gold-text pr-1">Services</span>
              </h2>

              {/* Right luminous line */}
              <div className="relative flex-1 h-[1.5px] bg-gradient-to-l from-transparent via-[#e4b852]/70 to-[#fff2b8]">
                <span
                  className="absolute left-[18%] top-1/2 -translate-y-1/2 w-10 h-2 rounded-full bg-[#fff3c2]/70 blur-[4px]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Diamond ornament divider below title */}
            <div className="flex items-center justify-center gap-2 mt-2.5 mb-3 w-52 sm:w-64" aria-hidden="true">
              <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#e4b852]/80" />
              <span className="w-1 h-1 rounded-full bg-[#f9e294]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff3c0] to-[#c9922c] shadow-[0_0_8px_rgba(249,226,148,0.65)]" />
              <span className="w-1 h-1 rounded-full bg-[#f9e294]" />
              <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#e4b852]/80" />
            </div>

            <p className="font-display text-[15px] sm:text-[17px] text-[#f5efe2]/92 tracking-[0.01em] max-w-xl">
              We offer a wide range of services to make your event perfect.
            </p>
          </div>

          {/* 4 Luxury Arch-Pedestal Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group relative text-left rounded-2xl overflow-hidden bg-[#070503] border-[1.5px] border-[#e4b852]/80 hover:border-[#fff2b8] transition-all duration-300 ease-out hover:-translate-y-2 shadow-[0_12px_32px_rgba(0,0,0,0.72),0_0_20px_rgba(228,184,82,0.14)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.82),0_0_32px_rgba(244,207,117,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294] cursor-pointer flex flex-col"
              >
                {/* Top beveled gold edge glint */}
                <span
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-[#fff6cf] to-transparent z-30 opacity-90 group-hover:w-36 transition-all duration-300"
                  aria-hidden="true"
                />

                {/* Top Photo */}
                <div className="relative h-[208px] sm:h-[200px] lg:h-[212px] w-full overflow-hidden bg-[#140f08]">
                  {!failedImages[service.id] ? (
                    <img
                      src={service.image}
                      alt={service.fullTitle}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1f170a] to-[#0b0805]">
                      <ServiceIcon type={service.icon} />
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070503]/90 via-[#070503]/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Curved Black Arch Pedestal + Medallion Icon */}
                <div className="relative flex-1 bg-[#060402] flex flex-col justify-between pb-5 pt-9 px-4">
                  {/* Smooth concave upward gold-rimmed arch overlapping the photo */}
                  <svg
                    viewBox="0 0 320 44"
                    preserveAspectRatio="none"
                    className="absolute -top-[34px] inset-x-0 w-full h-[36px] pointer-events-none z-10"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`ugm-card-arch-${service.id}`} x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#9c6c18" stopOpacity="0.45" />
                        <stop offset="30%" stopColor="#e6b850" stopOpacity="0.95" />
                        <stop offset="50%" stopColor="#fff3c0" stopOpacity="1" />
                        <stop offset="70%" stopColor="#e6b850" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#9c6c18" stopOpacity="0.45" />
                      </linearGradient>
                    </defs>
                    <path d="M0 44 Q160 -20 320 44 L320 44 L0 44 Z" fill="#060402" />
                    <path
                      d="M0 44 Q160 -20 320 44"
                      stroke={`url(#ugm-card-arch-${service.id})`}
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </svg>

                  {/* Soft inner amber ambient glow inside dark pedestal */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(ellipse 85% 90% at 50% 108%, rgba(228,184,82,0.22) 0%, rgba(228,184,82,0.04) 55%, transparent 78%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Centered Circular Gold Icon Medallion sitting on the arch crest */}
                  <div className="absolute -top-[42px] left-1/2 -translate-x-1/2 z-20">
                    <div className="w-[62px] h-[62px] rounded-full bg-[#090704] border-[1.5px] border-[#f0cb6f] group-hover:border-[#fff4c4] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.85),0_0_20px_rgba(228,184,82,0.34)] group-hover:shadow-[0_6px_22px_rgba(0,0,0,0.85),0_0_28px_rgba(249,226,148,0.62)] transition-all duration-300 group-hover:scale-108">
                      <ServiceIcon type={service.icon} />
                    </div>
                  </div>

                  {/* Title + Right-Aligned Circular Gold Arrow */}
                  <div className="relative z-10 flex items-center justify-center w-full min-h-[50px]">
                    <div className="text-center leading-[1.2] px-8">
                      <span className="block font-display font-medium text-[18px] text-[#fffdf7] group-hover:text-[#f9e294] transition-colors">
                        {service.titleLine1}
                      </span>
                      <span className="block font-display font-medium text-[18px] text-[#fffdf7] group-hover:text-[#f9e294] transition-colors">
                        {service.titleLine2}
                      </span>
                    </div>

                    <span
                      className="gold-btn absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-108"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4 text-[#120b04]" strokeWidth={2.5} />
                    </span>
                  </div>
                </div>

                {/* Bottom beveled gold edge glint */}
                <span
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-[#fff6cf] to-transparent z-30 opacity-85 group-hover:w-36 transition-all duration-300"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
