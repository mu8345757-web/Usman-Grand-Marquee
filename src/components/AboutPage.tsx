import React, { useState } from 'react';
import {
  ArrowRight,
  Gem,
  Users,
  ConciergeBell,
  Snowflake,
  ShieldCheck,
  Star,
  Check,
  MapPin,
  Crown,
} from 'lucide-react';
import { IMAGES, Review } from '../data';
import {
  CrownIcon,
  GoldFloralSprig,
  GoldWaveTop,
  GoldRibbonDivider,
  LaurelWreathBranch,
  GoldFlourishLine,
  BrushUnderline,
} from './GoldOrnament';
import { MarqueeHeroBackdrop } from './MarqueeHeroBackdrop';

interface AboutPageProps {
  reviews: Review[];
  onLearnMore: () => void;
  onOpenGallery: (index: number) => void;
  onOpenBooking: () => void;
}

const WHY_CHOOSE_ITEMS = [
  { icon: Gem, line1: 'Luxurious', line2: 'Setup' },
  { icon: Users, line1: 'Professional', line2: 'Staff' },
  { icon: ConciergeBell, line1: 'Delicious', line2: 'Food' },
  { icon: Snowflake, line1: 'AC Facility', line2: '' },
  { icon: ShieldCheck, line1: 'Safe & Secure', line2: 'Environment' },
  { icon: Star, line1: 'Affordable', line2: 'Packages', filled: true },
];

const FACILITY_FEATURES = [
  'Spacious & Elegant Banquet Hall',
  'Air Conditioned Hall',
  'Professional Sound System',
  'Beautiful Decoration',
  'Ample Parking Space',
  'Dedicated Event Support',
];

const FACILITY_PHOTOS = [
  { id: 'f1', title: 'Bridal Floral Stage Setup', image: IMAGES.weddingStage, galleryIdx: 0 },
  { id: 'f2', title: 'Grand Crystal Chandelier Aisle', image: IMAGES.facilityAisleHall, galleryIdx: 1 },
  { id: 'f3', title: 'Elegant Round-Table Banquet', image: IMAGES.banquetHall, galleryIdx: 2 },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  reviews,
  onLearnMore,
  onOpenGallery,
  onOpenBooking,
}) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const featuredReview = reviews[0];

  const markFailed = (key: string) =>
    setFailed((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="bg-[#050402] text-[#fffdf7] overflow-hidden">
      {/* 1. COMPACT ABOUT US HERO BANNER */}
      <section className="relative bg-[#050402] min-h-[290px] sm:min-h-[340px] flex items-center overflow-hidden">
        <MarqueeHeroBackdrop variant="compact" bottomFadeColor="#050402" />

        {/* Left corner gold floral hint */}
        <GoldFloralSprig className="hidden md:block absolute -left-10 bottom-2 w-[150px] opacity-60" />

        <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <div className="max-w-[500px] flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3 w-full max-w-[360px]">
              <span className="flex-1 gold-line-left" aria-hidden="true" />
              <p className="font-script text-[52px] sm:text-[62px] leading-[0.88] gold-text shrink-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                About Us
              </p>
              <span className="flex-1 gold-line-right" aria-hidden="true" />
            </div>

            <h1
              className="font-display font-bold text-[#fffdf7] tracking-[-0.01em] mt-1 leading-tight drop-shadow-[0_3px_18px_rgba(0,0,0,0.85)]"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Usman Grand Marquee
            </h1>

            <div className="flex items-center justify-center gap-2.5 w-44 my-2.5" aria-hidden="true">
              <span className="flex-1 gold-line-left" />
              <CrownIcon className="w-6 h-4 shrink-0" />
              <span className="flex-1 gold-line-right" />
            </div>

            <p className="font-display italic text-[16px] sm:text-[18px] text-[#fff6df] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Where Every Celebration Becomes Unforgettable
            </p>
          </div>
        </div>

        {/* Flowing sweeping metallic gold ribbon along hero bottom */}
        <div className="absolute inset-x-0 -bottom-2 z-20 pointer-events-none">
          <GoldRibbonDivider className="h-[38px] sm:h-[52px]" />
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="relative bg-[#070503] py-12 sm:py-16 overflow-hidden">
        <GoldFloralSprig flip className="hidden lg:block absolute -right-4 top-0 w-[230px] opacity-60" />
        <GoldFloralSprig flip className="hidden lg:block absolute right-10 -bottom-12 w-[200px] opacity-45 -rotate-12" />

        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left: Lounge Hall Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden gold-border-glow bg-[#0c0905] aspect-[16/10]">
                {!failed.story ? (
                  <img
                    src={IMAGES.aboutLoungeHall}
                    alt="Usman Grand Marquee luxury marble lounge hall with crystal chandeliers"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('story')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#140f08]">
                    <Crown className="w-10 h-10 text-[#e4b852]/40" />
                  </div>
                )}
              </div>
            </div>

            {/* Middle: Our Story Copy */}
            <div className="lg:col-span-5 space-y-3 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <span className="w-10 sm:w-14 gold-line-left" aria-hidden="true" />
                <span className="font-display italic text-[20px] sm:text-[22px] gold-text whitespace-nowrap">
                  Our Story
                </span>
                <span className="w-16 sm:w-24 gold-line-right" aria-hidden="true" />
              </div>

              <h2 className="font-display font-bold text-[22px] sm:text-[25px] leading-snug text-[#fffdf7]">
                A Legacy of Elegance &amp; Excellence
              </h2>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#ece4d4]/92">
                Usman Grand Marquee was established with a simple vision – to create unforgettable moments for our valued guests. With years of experience in the event and hospitality industry, we have dedicated ourselves to providing the perfect venue for weddings, parties, and all kinds of special occasions.
              </p>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#ece4d4]/92">
                Our commitment to quality, elegance and customer satisfaction has made us one of the most trusted marquees in Faisalabad.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onLearnMore}
                  className="gold-btn px-6 py-2.5 rounded-full inline-flex items-center gap-2 text-[13.5px] font-semibold cursor-pointer"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Decorative Script & Calligraphic Flourishes */}
            <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center">
              <GoldFlourishLine className="w-36 h-6 -mb-1" />
              <p className="font-script text-[40px] leading-[0.9] gold-text -rotate-6 py-1 drop-shadow-[0_2px_10px_rgba(228,184,82,0.22)]">
                Making
                <span className="block whitespace-nowrap">Your Events</span>
                <span className="block">Special</span>
              </p>
              <GoldFlourishLine flip className="w-36 h-6 -mt-0.5" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US? (6 CARDS) */}
      <section className="relative bg-[#050402] overflow-hidden">
        <GoldWaveTop className="h-[34px] sm:h-[44px]" />

        <div className="bg-[#080604] pt-1 pb-12 sm:pb-14">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center mb-7">
              <CrownIcon className="w-6 h-4 mb-1.5" />
              <div className="flex items-center justify-center gap-3 w-full max-w-md">
                <span className="flex-1 gold-line-left" aria-hidden="true" />
                <h2 className="font-display font-bold text-[26px] sm:text-[31px] leading-none gold-text whitespace-nowrap shrink-0">
                  Why Choose Us?
                </h2>
                <span className="flex-1 gold-line-right" aria-hidden="true" />
              </div>
              <p className="font-display italic text-[14.5px] sm:text-[16px] text-[#f5eedf]/92 mt-1.5">
                Because Your Happiness is Our Priority
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {WHY_CHOOSE_ITEMS.map(({ icon: Icon, line1, line2, filled }) => (
                <div
                  key={line1}
                  className="group rounded-xl bg-[#0a0805] border border-[#e4b852]/65 px-3 py-5 flex flex-col items-center justify-center text-center shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:border-[#fff0b3] hover:bg-gradient-to-b hover:from-[#e4b852]/20 hover:via-[#e4b852]/10 hover:to-[#0a0805] hover:shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_26px_rgba(228,184,82,0.28)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-transparent group-hover:bg-[#e4b852]/18 border border-transparent group-hover:border-[#f9e294]/50 group-hover:shadow-[0_0_22px_rgba(244,207,117,0.48)] flex items-center justify-center mb-2.5 transition-all duration-300">
                    <Icon
                      className={`w-8 h-8 text-[#f4cf75] drop-shadow-[0_0_10px_rgba(244,207,117,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#fff3be] ${
                        filled ? 'fill-[#f4cf75] group-hover:fill-[#fff3be]' : ''
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[13.5px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors duration-300">
                    {line1}
                  </span>
                  {line2 && (
                    <span className="text-[13.5px] font-semibold leading-tight text-[#fffdf7] group-hover:text-[#fff0b3] transition-colors duration-300">
                      {line2}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="mt-2 h-[2px] w-0 group-hover:w-10 rounded-full bg-gradient-to-r from-transparent via-[#f9e294] to-transparent transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR FACILITIES SECTION */}
      <section className="relative bg-[#060402] py-10 sm:py-14 border-t border-[#e4b852]/18 overflow-hidden">
        <GoldFloralSprig flip className="hidden lg:block absolute -right-10 -top-6 w-[200px] opacity-60" />

        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left: Heading & Checklist */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex flex-col items-start">
                <CrownIcon className="w-6 h-4 ml-12 mb-0.5" />
                <div className="flex items-center gap-3 w-full">
                  <h2 className="font-display italic font-bold text-[28px] sm:text-[32px] leading-none gold-text whitespace-nowrap shrink-0">
                    Our Facilities
                  </h2>
                  <span className="w-16 gold-line-right" aria-hidden="true" />
                </div>
              </div>

              <p className="text-[13.5px] sm:text-[14.5px] font-medium text-[#f5eedf]/92">
                Modern Amenities for a Perfect Event
              </p>

              <ul className="space-y-2 pt-1">
                {FACILITY_FEATURES.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-[#efe8d8]">
                    <span className="w-4 h-4 rounded-full gold-btn inline-flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-[#0a0805]" strokeWidth={3.2} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: 3 Square-ish Gold-Bordered Photos */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FACILITY_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenGallery(photo.galleryIdx)}
                  className="group rounded-xl overflow-hidden border-[1.5px] border-[#e4b852]/70 hover:border-[#fff0b3] bg-[#0c0905] aspect-[11/10] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294]"
                  aria-label={`View ${photo.title}`}
                >
                  {!failed[photo.id] ? (
                    <img
                      src={photo.image}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(photo.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#140f08]">
                      <Crown className="w-8 h-8 text-[#e4b852]/40" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS / LAUREL STATS STRIP */}
      <section className="relative bg-[#060402] py-4 sm:py-6">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#090704] border border-[#e4b852]/65 px-4 sm:px-6 py-5 shadow-[0_0_24px_rgba(228,184,82,0.08)]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 items-center">
              {/* Stat 1 */}
              <div className="flex items-center justify-center gap-2 px-2">
                <LaurelWreathBranch className="w-6 h-12" />
                <div className="text-center leading-tight tabular-nums">
                  <p className="font-display font-bold text-[24px] sm:text-[27px] gold-text">
                    1000+
                  </p>
                  <p className="text-[12.5px] text-[#f4efe4]">Happy Events</p>
                </div>
                <LaurelWreathBranch flip className="w-6 h-12" />
              </div>

              {/* Stat 2 */}
              <div className="flex items-center justify-center gap-2 px-2 lg:border-l lg:border-[#e4b852]/25">
                <LaurelWreathBranch className="w-6 h-12" />
                <div className="text-center leading-tight tabular-nums">
                  <p className="font-display font-bold text-[24px] sm:text-[27px] gold-text">
                    5000+
                  </p>
                  <p className="text-[12.5px] text-[#f4efe4]">Satisfied Clients</p>
                </div>
                <LaurelWreathBranch flip className="w-6 h-12" />
              </div>

              {/* Stat 3 */}
              <div className="flex items-center justify-center gap-2 px-2 lg:border-l lg:border-[#e4b852]/25">
                <LaurelWreathBranch className="w-6 h-12" />
                <div className="text-center leading-tight tabular-nums flex flex-col items-center">
                  <CrownIcon className="w-4 h-3 -mb-0.5" />
                  <p className="font-display font-bold text-[21px] sm:text-[24px] gold-text whitespace-nowrap">
                    5 Years
                  </p>
                  <p className="text-[12px] text-[#f4efe4] whitespace-nowrap">of Excellence</p>
                </div>
                <LaurelWreathBranch flip className="w-6 h-12" />
              </div>

              {/* Stat 4 */}
              <div className="flex items-center justify-center gap-2.5 px-2 lg:border-l lg:border-[#e4b852]/25">
                <MapPin className="w-9 h-9 text-[#f4cf75] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <div className="leading-tight">
                  <p className="font-display font-bold text-[20px] sm:text-[22px] gold-text">
                    Faisalabad
                  </p>
                  <p className="text-[12.5px] text-[#f4efe4]">Our Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT OUR CLIENTS SAY SECTION */}
      <section id="reviews" className="relative bg-[#060402] pt-8 pb-14 sm:pb-16 overflow-hidden">
        {/* Subtle translucent banquet chandelier photo fading in on far right */}
        <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[44%] pointer-events-none">
          {!failed.reviewBg && (
            <img
              src={IMAGES.banquetHall}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => markFailed('reviewBg')}
              className="w-full h-full object-cover opacity-35"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #060402 0%, rgba(6,4,2,0.82) 38%, rgba(6,4,2,0.22) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #060402 0%, rgba(6,4,2,0.12) 28%, rgba(6,4,2,0.45) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 max-w-lg mx-auto mb-6">
            <span className="flex-1 gold-line-left" aria-hidden="true" />
            <h2 className="font-display italic font-bold text-[26px] sm:text-[31px] gold-text whitespace-nowrap shrink-0">
              What Our Clients Say
            </h2>
            <span className="flex-1 gold-line-right" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Ali Raza Portrait Review Card */}
            <div className="lg:col-span-6">
              {featuredReview && (
                <div className="rounded-xl bg-[#080604]/92 border border-[#e4b852]/55 p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-[0_8px_28px_rgba(0,0,0,0.6)]">
                  <div className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-full overflow-hidden border-2 border-[#e4b852]/80 bg-[#1a150e] shrink-0">
                    {!failed.aliAvatar ? (
                      <img
                        src={IMAGES.avatarAliRaza}
                        alt={featuredReview.name}
                        referrerPolicy="no-referrer"
                        onError={() => markFailed('aliAvatar')}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#2563c2] text-white text-2xl font-bold">
                        {featuredReview.initial}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="font-display font-bold text-[19px] text-[#fffdf7] leading-tight">
                      {featuredReview.name}
                    </p>
                    <div className="flex items-center gap-0.5 mt-1" aria-label={`${featuredReview.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= featuredReview.rating
                              ? 'text-[#f4c654] fill-[#f4c654]'
                              : 'text-[#8e8470]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-[11.5px] text-[#cdc3ae] mt-0.5 tabular-nums">
                      9 reviews · 4 photos
                    </p>
                    <p className="text-[13px] leading-[1.45] text-[#f2ecdf]/95 mt-1.5">
                      {featuredReview.comment}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: "Your Trust Our Success" Script Quote */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-start lg:pl-8">
              <div className="relative inline-flex items-start gap-2">
                <span
                  className="font-display text-[68px] sm:text-[82px] leading-[0.6] gold-text select-none -mt-1"
                  aria-hidden="true"
                >
                  “
                </span>
                <div className="flex flex-col items-center">
                  <p className="font-script text-[42px] sm:text-[50px] leading-[0.9] gold-text -rotate-6 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                    Your Trust
                    <span className="block">Our Success”</span>
                  </p>
                  <BrushUnderline className="w-44 sm:w-52 h-4 mt-1 -rotate-3" />
                </div>
              </div>
            </div>
          </div>

          <div className="sr-only">
            <button type="button" onClick={onOpenBooking}>Book Event</button>
          </div>
        </div>

        {/* Bottom Metallic Gold Wave into Footer */}
        <div className="absolute inset-x-0 -bottom-2 z-20 pointer-events-none">
          <GoldRibbonDivider className="h-[34px] sm:h-[46px]" />
        </div>
      </section>
    </div>
  );
};
