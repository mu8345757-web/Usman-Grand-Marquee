import React, { useState } from 'react';
import {
  LayoutGrid,
  Cake,
  Briefcase,
  Star,
  UtensilsCrossed,
  Home,
  Gem,
  Camera,
  Users,
  Calendar,
  ArrowRight,
  Crown,
} from 'lucide-react';
import {
  IMAGES,
  GALLERY_PAGE_ITEMS,
  GalleryFilterId,
  GalleryPageItem,
} from '../data';
import {
  CrownIcon,
  GoldFloralSprig,
  GoldWaveTop,
  WeddingRingsIcon,
} from './GoldOrnament';
import { MarqueeHeroBackdrop } from './MarqueeHeroBackdrop';

interface GalleryPageProps {
  onOpenLightbox: (items: GalleryPageItem[], index: number) => void;
  onOpenBooking: () => void;
}

const FILTER_TABS: {
  id: GalleryFilterId;
  label: string;
  icon: 'grid' | 'rings' | 'cake' | 'briefcase' | 'star' | 'food' | 'home';
}[] = [
  { id: 'all', label: 'All Photos', icon: 'grid' },
  { id: 'weddings', label: 'Weddings', icon: 'rings' },
  { id: 'birthdays', label: 'Birthdays', icon: 'cake' },
  { id: 'corporate', label: 'Corporate Events', icon: 'briefcase' },
  { id: 'setup', label: 'Setup & Decoration', icon: 'star' },
  { id: 'food', label: 'Food', icon: 'food' },
  { id: 'exterior', label: 'Exterior View', icon: 'home' },
];

const GalleryIcon: React.FC<{
  type:
    | 'grid'
    | 'rings'
    | 'cake'
    | 'star'
    | 'briefcase'
    | 'food'
    | 'home'
    | 'gem'
    | 'crown'
    | 'camera';
  className?: string;
}> = ({ type, className = 'w-4 h-4' }) => {
  switch (type) {
    case 'grid':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'rings':
      return <WeddingRingsIcon className="w-5 h-4 shrink-0" />;
    case 'cake':
      return <Cake className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={`${className} fill-current`} aria-hidden="true" />;
    case 'food':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'crown':
      return <CrownIcon className="w-5 h-3.5 shrink-0" />;
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
  }
};

const STATS_STRIP = [
  { icon: Camera, value: '1000+', label: 'Happy Moments' },
  { icon: Gem, value: '500+', label: 'Events Completed' },
  { icon: Star, value: '5 Years', label: 'of Excellence', filled: true },
  { icon: Users, value: '1000+', label: 'Satisfied Guests' },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onOpenLightbox,
  onOpenBooking,
}) => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterId>('all');
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => setFailed((prev) => ({ ...prev, [id]: true }));

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_PAGE_ITEMS
      : GALLERY_PAGE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-[#060402] text-[#fffdf7] overflow-hidden">
      {/* 1. COMPACT OUR GALLERY HERO BANNER */}
      <section className="relative bg-[#050402] min-h-[260px] sm:min-h-[310px] flex items-center overflow-hidden">
        <MarqueeHeroBackdrop variant="compact" bottomFadeColor="#060402" />

        {/* Left corner gold floral accent */}
        <GoldFloralSprig className="hidden md:block absolute -left-8 top-2 w-[170px] opacity-85" />
        <GoldFloralSprig className="hidden md:block absolute -left-10 bottom-4 w-[155px] opacity-70 rotate-12" />

        <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-[500px] flex flex-col items-center text-center">
            <h1 className="font-script text-[62px] sm:text-[78px] leading-[0.88] gold-text drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
              Our Gallery
            </h1>

            <div className="flex items-center justify-center gap-2.5 w-44 my-2.5" aria-hidden="true">
              <span className="flex-1 gold-line-left" />
              <CrownIcon className="w-6 h-4 shrink-0" />
              <span className="flex-1 gold-line-right" />
            </div>

            <p className="font-display italic text-[16px] sm:text-[18.5px] text-[#fff6df] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              A Collection of Our Memorable Moments
            </p>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR + 3x3 GALLERY GRID */}
      <section className="relative -mt-8 sm:-mt-11 z-20">
        <GoldWaveTop className="h-[34px] sm:h-[46px]" />

        <div className="bg-[#080604] pb-10 sm:pb-12">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* 7 Interactive Category Filter Pills */}
            <div className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-3 mb-5">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 rounded-full inline-flex items-center gap-2 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'gold-btn font-semibold text-[#100b04]'
                        : 'bg-[#090704] border border-[#e4b852]/60 text-[#f5eedf] hover:border-[#f9e294] hover:text-[#f9e294]'
                    }`}
                  >
                    <GalleryIcon
                      type={tab.icon}
                      className={`w-4 h-4 ${isActive ? 'text-[#100b04]' : 'text-[#f4cf75]'}`}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 3x3 Gallery Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
              {filteredItems.map((item, idx) => (
                <div key={item.id} className="relative pb-3">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(filteredItems, idx)}
                    className="group block w-full rounded-xl overflow-hidden border-[1.5px] border-[#e4b852]/75 hover:border-[#fff0b3] bg-[#0e0a06] aspect-[16/10] shadow-[0_6px_22px_rgba(0,0,0,0.55)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294]"
                    aria-label={`Open ${item.label}: ${item.title}`}
                  >
                    {!failed[item.id] ? (
                      item.image === IMAGES.heroFacade ? (
                        <div className="relative w-full h-full overflow-hidden bg-[#0a0806]">
                          <img
                            src={item.image}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[center_22%] scale-110 blur-[14px] brightness-[0.5]"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative h-full aspect-[1024/1125] overflow-hidden shadow-[0_0_24px_rgba(0,0,0,0.45)]">
                              <img
                                src={item.image}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                onError={() => markFailed(item.id)}
                                className="absolute left-0 -top-[1.5%] w-full h-[138%] object-cover object-top transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(item.id)}
                          style={{ objectPosition: item.objectPosition ?? 'center center' }}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#140f08]">
                        <Crown className="w-10 h-10 text-[#e4b852]/40" />
                      </div>
                    )}
                  </button>

                  {/* Centered dark gold-outlined pill label overlapping bottom edge */}
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(filteredItems, idx)}
                    className="absolute left-1/2 -translate-x-1/2 bottom-0 px-4 py-1.5 rounded-full bg-[#090704] border border-[#e4b852]/80 text-[#fffdf7] hover:border-[#fff0b3] hover:text-[#f9e294] inline-flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap shadow-[0_4px_14px_rgba(0,0,0,0.8)] cursor-pointer transition-colors"
                  >
                    <GalleryIcon
                      type={item.icon}
                      className="w-4 h-4 text-[#f4cf75] shrink-0"
                    />
                    <span>{item.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4-COLUMN STATS BAR */}
      <section className="relative bg-[#070503] py-3">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#090704] border border-[#e4b852]/65 px-4 py-4 shadow-[0_0_24px_rgba(228,184,82,0.09)]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 items-center">
              {STATS_STRIP.map(({ icon: Icon, value, label, filled }, idx) => (
                <div
                  key={label}
                  className={`flex items-center justify-center gap-3 px-3 ${
                    idx > 0 ? 'lg:border-l lg:border-[#e4b852]/30' : ''
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 sm:w-9 sm:h-9 text-[#f4cf75] shrink-0 ${
                      filled ? 'fill-[#f4cf75]' : ''
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="leading-tight tabular-nums">
                    <p className="font-display font-bold text-[22px] sm:text-[26px] text-[#fffdf7] whitespace-nowrap">
                      {value}
                    </p>
                    <p className="text-[12px] text-[#ebe3d2]/90 whitespace-nowrap">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. LET'S CAPTURE YOUR SPECIAL MOMENTS BANNER */}
      <section className="relative bg-[#060402] py-6 sm:py-8 overflow-hidden">
        <GoldFloralSprig className="hidden lg:block absolute -left-8 -bottom-6 w-[180px] opacity-65" />
        <GoldFloralSprig flip className="hidden lg:block absolute -right-8 -bottom-6 w-[180px] opacity-65" />

        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-2xl bg-gradient-to-r from-[#1a1308] via-[#090704] to-[#1a1308] border border-[#e4b852]/70 px-6 sm:px-10 py-5 sm:py-6 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-[0_0_28px_rgba(228,184,82,0.12)]">
            {/* Classic Vintage Camera */}
            <div className="w-32 sm:w-40 shrink-0 flex items-center justify-center">
              {!failed.cam ? (
                <img
                  src={IMAGES.vintageCamera}
                  alt="Vintage film camera"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed('cam')}
                  className="w-full h-auto object-contain mix-blend-lighten drop-shadow-[0_4px_14px_rgba(228,184,82,0.22)]"
                />
              ) : (
                <Camera className="w-16 h-16 text-[#f4cf75]" />
              )}
            </div>

            {/* Center Heading & Subline */}
            <div className="text-center flex-1">
              <h2 className="font-script text-[42px] sm:text-[52px] leading-[0.95] gold-text drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Let&apos;s Capture Your Special Moments
              </h2>
              <p className="text-[14px] sm:text-[15.5px] text-[#f5eedf]/92 mt-1">
                Book Your Event Today and Make It Unforgettable
              </p>
            </div>

            {/* Right CTA Button */}
            <button
              type="button"
              onClick={onOpenBooking}
              className="gold-btn px-7 py-3 rounded-full inline-flex items-center gap-2 text-[14px] font-bold text-[#100a03] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
