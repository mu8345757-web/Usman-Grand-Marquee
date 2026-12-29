import React, { useState } from 'react';
import {
  ArrowRight,
  Gift,
  Users,
  ConciergeBell,
  Armchair,
  Snowflake,
  Gem,
  ShieldCheck,
  Star,
  Calendar,
  CalendarCog,
  Check,
  Crown,
} from 'lucide-react';
import { IMAGES, SERVICES_PAGE_ITEMS, ServiceItem } from '../data';
import {
  CrownIcon,
  GoldArchDivider,
  GoldFloralSprig,
  WeddingRingsIcon,
} from './GoldOrnament';

interface ServicesPageProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: (eventType?: string) => void;
}

const ServiceCardIcon: React.FC<{ type: ServiceItem['icon'] }> = ({ type }) => {
  switch (type) {
    case 'rings':
      return <WeddingRingsIcon className="w-9 h-7 shrink-0" />;
    case 'gift':
      return <Gift className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'users':
      return <Users className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'food':
      return <ConciergeBell className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'sofa':
      return <Armchair className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'ac':
      return <Snowflake className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Gem className="w-7 h-7 text-[#f3ce74] shrink-0" strokeWidth={1.9} aria-hidden="true" />;
  }
};

const TRUST_STRIP = [
  { icon: Gem, line1: 'Premium Venue', line2: '& Elegant Decor' },
  { icon: ShieldCheck, line1: 'Safe & Secure', line2: 'Environment' },
  { icon: Users, line1: 'Professional Staff', line2: '& Management' },
  { icon: Star, line1: 'Customer Satisfaction', line2: 'Our Priority', filled: true },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: 1,
    icon: Calendar,
    title: 'Book Your Date',
    subtitle: 'Choose your event date.',
  },
  {
    num: 2,
    icon: CalendarCog,
    title: 'Customize Your Event',
    subtitle: 'Tell us your requirements.',
  },
  {
    num: 3,
    icon: Check,
    title: 'Enjoy Your Event',
    subtitle: "We'll take care of the rest.",
    isCheckBadge: true,
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectService,
  onOpenBooking,
}) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const markFailed = (id: string) => setFailed((prev) => ({ ...prev, [id]: true }));

  return (
    <div className="bg-[#070503] text-[#fffdf7] overflow-hidden">
      {/* 1. COMPACT OUR SERVICES HERO BANNER */}
      <section className="relative bg-[#050402] min-h-[260px] sm:min-h-[320px] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {!failed.hero ? (
            <img
              src={IMAGES.banquetHall}
              alt="Usman Grand Marquee opulent chandelier banquet hall"
              referrerPolicy="no-referrer"
              onError={() => markFailed('hero')}
              className="w-full h-full object-cover object-[70%_48%]"
            />
          ) : (
            <div className="w-full h-full bg-[#0b0805]" />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #040302 0%, #040302 35%, rgba(4,3,2,0.92) 44%, rgba(4,3,2,0.44) 56%, rgba(4,3,2,0.08) 76%, rgba(4,3,2,0.22) 100%)',
            }}
          />
        </div>

        {/* Left corner gold floral accent */}
        <GoldFloralSprig className="hidden md:block absolute -left-10 bottom-3 w-[160px] opacity-75" />

        <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-[540px] flex flex-col items-center text-center">
            <h1 className="flex items-baseline justify-center gap-3 leading-none">
              <span className="font-script text-[62px] sm:text-[78px] gold-text drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                Our
              </span>
              <span
                className="font-display font-bold text-[#fffdf7] tracking-[-0.01em] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)' }}
              >
                Services
              </span>
            </h1>

            <div className="flex items-center justify-center gap-2.5 w-44 my-2.5" aria-hidden="true">
              <span className="flex-1 gold-line-left" />
              <CrownIcon className="w-7 h-4 shrink-0" />
              <span className="flex-1 gold-line-right" />
            </div>

            <p className="font-display italic text-[17px] sm:text-[20px] text-[#fff6df] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Making Your Events Unforgettable
            </p>
          </div>
        </div>

        {/* Smooth upward concave golden arch */}
        <div className="absolute inset-x-0 -bottom-1 z-20 pointer-events-none">
          <GoldArchDivider className="h-[34px] sm:h-[46px]" />
        </div>
      </section>

      {/* 2. OUR SERVICES 6-CARD GRID (3x2) */}
      <section className="relative bg-[#070503] pt-2 pb-10 sm:pb-12">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-8">
            <CrownIcon className="w-7 h-4 mb-1.5" />
            <div className="flex items-center justify-center gap-3 w-full max-w-lg">
              <span className="flex-1 gold-line-left" aria-hidden="true" />
              <h2 className="font-display font-bold text-[30px] sm:text-[36px] leading-none gold-text whitespace-nowrap shrink-0">
                Our Services
              </h2>
              <span className="flex-1 gold-line-right" aria-hidden="true" />
            </div>
            <p className="text-[14px] sm:text-[15px] text-[#f4efe4]/92 mt-2">
              We offer a wide range of services to make your special moments perfect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_PAGE_ITEMS.map((service) => (
              <div
                key={service.id}
                className="group rounded-xl overflow-hidden bg-[#090704] border-[1.5px] border-[#e4b852]/75 hover:border-[#fff0b3] shadow-[0_8px_24px_rgba(0,0,0,0.55)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.7),0_0_24px_rgba(228,184,82,0.25)] flex flex-col transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Card Top Image */}
                <div className="relative aspect-[16/10] bg-[#120e08] overflow-hidden">
                  {!failed[service.id] ? (
                    <img
                      src={service.image}
                      alt={service.fullTitle}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(service.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#140f08]">
                      <Crown className="w-10 h-10 text-[#e4b852]/40" />
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#090704] to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Body */}
                <div className="px-4 pt-3.5 pb-4 flex flex-col items-center text-center flex-1 border-t border-[#e4b852]/30">
                  <div className="flex items-center justify-center gap-2.5 mb-2">
                    <ServiceCardIcon type={service.icon} />
                    <h3 className="font-display font-bold text-[19px] text-[#fffdf7]">
                      {service.fullTitle}
                    </h3>
                  </div>

                  <p className="text-[13px] leading-[1.5] text-[#ebe3d2]/92 max-w-[260px] mb-4 flex-1">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="gold-btn px-5 py-1.5 rounded-full inline-flex items-center gap-1.5 text-[12.5px] font-semibold cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 4-COLUMN TRUST STRIP */}
      <section className="relative bg-[#070503] py-3">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#090704] border border-[#e4b852]/65 px-4 py-4 shadow-[0_0_20px_rgba(228,184,82,0.08)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 items-center">
              {TRUST_STRIP.map(({ icon: Icon, line1, line2, filled }, idx) => (
                <div
                  key={line1}
                  className={`group flex items-center justify-center gap-3 px-3 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                    idx > 0 ? 'lg:border-l lg:border-[#e4b852]/30' : ''
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 text-[#f4cf75] shrink-0 drop-shadow-[0_0_8px_rgba(244,207,117,0.3)] transition-transform duration-200 group-hover:scale-110 ${
                      filled ? 'fill-[#f4cf75]' : ''
                    }`}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <div className="leading-tight text-left">
                    <span className="block text-[13.5px] font-semibold text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors whitespace-nowrap">
                      {line1}
                    </span>
                    <span className="block text-[13px] text-[#e8dfce]/92 whitespace-nowrap">
                      {line2}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (3-STEP FLOW) */}
      <section className="relative bg-[#060402] py-8 sm:py-10 overflow-hidden">
        <GoldFloralSprig className="hidden lg:block absolute -left-8 -top-2 w-[170px] opacity-65" />
        <GoldFloralSprig flip className="hidden lg:block absolute -right-8 -top-2 w-[170px] opacity-65" />

        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="flex items-center justify-center gap-3 w-full max-w-md">
              <span className="flex-1 gold-line-left" aria-hidden="true" />
              <h2 className="font-display font-bold text-[28px] sm:text-[32px] leading-none gold-text whitespace-nowrap shrink-0">
                How It Works
              </h2>
              <span className="flex-1 gold-line-right" aria-hidden="true" />
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#f4efe4]/90 mt-1.5">
              Booking your event with us is simple and easy.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-3 lg:gap-4">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.num}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="group relative flex-1 rounded-xl bg-[#090704] border border-[#e4b852]/70 hover:border-[#fff0b3] hover:bg-gradient-to-b hover:from-[#e4b852]/18 hover:to-[#090704] hover:shadow-[0_12px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(228,184,82,0.24)] hover:-translate-y-1 px-5 py-4 flex items-center justify-center lg:justify-start gap-3.5 text-left transition-all duration-300 cursor-pointer"
                  >
                    <span className="absolute -top-3 left-3 w-7 h-7 rounded-full gold-btn inline-flex items-center justify-center text-[13px] font-bold text-[#0c0803] tabular-nums shadow-md transition-transform duration-300 group-hover:scale-110">
                      {step.num}
                    </span>

                    {step.isCheckBadge ? (
                      <span className="w-9 h-9 rounded-full gold-btn inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                        <Check className="w-5 h-5 text-[#090704]" strokeWidth={3} aria-hidden="true" />
                      </span>
                    ) : (
                      <Icon className="w-9 h-9 text-[#f4cf75] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#fff3be]" strokeWidth={1.6} aria-hidden="true" />
                    )}

                    <div>
                      <p className="text-[14.5px] font-semibold text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors leading-tight">
                        {step.title}
                      </p>
                      <p className="text-[12px] text-[#dfd7c5]/88 mt-0.5">{step.subtitle}</p>
                    </div>
                  </button>

                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-6 h-6 text-[#f4cf75] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. READY TO PLAN YOUR SPECIAL EVENT? GOLD BANNER */}
      <section className="relative cta-gold-ribbon py-7 sm:py-8 overflow-hidden border-y border-[#fae296]/70">
        {/* Soft floral side botanical silhouettes */}
        <GoldFloralSprig className="hidden sm:block absolute -left-8 -bottom-6 w-[180px] opacity-40" />
        <GoldFloralSprig flip className="hidden sm:block absolute -right-8 -bottom-6 w-[180px] opacity-40" />

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <path
            d="M0 78C260 20 560 118 890 48C1130 -2 1320 52 1440 24V120H0V78Z"
            fill="#8c5f14"
            fillOpacity="0.28"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <WeddingRingsIcon className="w-16 h-12 drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)] shrink-0" />
            <div>
              <h2 className="font-script text-[40px] sm:text-[48px] leading-[0.95] text-[#140d04]">
                Ready to Plan Your Special Event?
              </h2>
              <p className="text-[14px] sm:text-[15.5px] font-medium text-[#211607] mt-0.5">
                Contact us today and let us make your event extraordinary.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="gold-btn border border-[#3d2807]/50 px-7 py-3 rounded-full inline-flex items-center gap-2 text-[14px] font-bold text-[#100a03] whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
