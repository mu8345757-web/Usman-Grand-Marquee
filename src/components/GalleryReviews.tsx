import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Star, Crown, Quote } from 'lucide-react';
import { GALLERY_ITEMS, Review } from '../data';
import { CrownIcon } from './GoldOrnament';

interface GalleryReviewsProps {
  reviews: Review[];
  onOpenGallery: (initialIndex?: number) => void;
  onOpenAddReview: () => void;
}

const TopGoldWaveRibbon: React.FC = () => (
  <svg
    viewBox="0 0 1440 74"
    preserveAspectRatio="none"
    className="w-full h-[46px] sm:h-[62px] block pointer-events-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-gr-top-fill" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9c6c18" />
        <stop offset="18%" stopColor="#f9e294" />
        <stop offset="46%" stopColor="#d9a43c" />
        <stop offset="78%" stopColor="#fff3be" />
        <stop offset="100%" stopColor="#9c6c18" />
      </linearGradient>
    </defs>
    {/* Top sweeping metallic band */}
    <path
      d="M0 44 C190 8 360 12 560 40 C780 68 1020 14 1260 22 C1340 25 1398 34 1440 42 L1440 52 C1392 44 1336 35 1258 32 C1022 24 780 76 558 50 C360 24 192 20 0 54 Z"
      fill="url(#ugm-gr-top-fill)"
      opacity="0.95"
    />
    {/* Crisp bright edge filament */}
    <path
      d="M0 44 C190 8 360 12 560 40 C780 68 1020 14 1260 22 C1340 25 1398 34 1440 42"
      stroke="#fff6d0"
      strokeWidth="1.6"
      strokeOpacity="0.85"
      fill="none"
    />
  </svg>
);

const BottomGoldWaveRibbon: React.FC = () => (
  <svg
    viewBox="0 0 1440 72"
    preserveAspectRatio="none"
    className="w-full h-[44px] sm:h-[60px] block pointer-events-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ugm-gr-bot-fill" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8c6014" />
        <stop offset="16%" stopColor="#fff1ba" />
        <stop offset="50%" stopColor="#e6b850" />
        <stop offset="82%" stopColor="#fff2bc" />
        <stop offset="100%" stopColor="#8c6014" />
      </linearGradient>
    </defs>
    <path
      d="M0 16 C210 56 440 60 720 34 C990 10 1230 14 1440 30 L1440 40 C1228 24 992 22 722 46 C442 70 212 68 0 28 Z"
      fill="url(#ugm-gr-bot-fill)"
      opacity="0.92"
    />
    <path
      d="M0 16 C210 56 440 60 720 34 C990 10 1230 14 1440 30"
      stroke="#fff6d2"
      strokeWidth="1.5"
      strokeOpacity="0.82"
      fill="none"
    />
  </svg>
);

const FleurCrestOrnament: React.FC = () => (
  <div className="relative z-10 flex items-center justify-center gap-4 max-w-[680px] mx-auto px-4 -mb-3 sm:-mb-4">
    <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#e4b852]/50 to-[#f9e294]/85" aria-hidden="true" />
    <svg
      viewBox="0 0 120 48"
      fill="none"
      className="w-[88px] sm:w-[108px] h-auto shrink-0 drop-shadow-[0_0_12px_rgba(244,207,117,0.5)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ugm-fleur-grad" x1="0" y1="0" x2="120" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9a53e" />
          <stop offset="50%" stopColor="#fff4be" />
          <stop offset="100%" stopColor="#b57d1f" />
        </linearGradient>
      </defs>
      {/* Center Royal Fleur-de-lis Petal */}
      <path
        d="M60 4 C65 13 69 22 60 36 C51 22 55 13 60 4 Z"
        fill="url(#ugm-fleur-grad)"
      />
      {/* Left Sweeping Scroll */}
      <path
        d="M54 31 C42 26 32 16 26 19 C22 21 23 28 29 29 C35 30 40 25 46 31 C36 33 27 38 22 33 C18 29 20 22 14 23"
        stroke="url(#ugm-fleur-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 28 C47 21 44 13 40 16 C37 19 42 28 53 31 Z"
        fill="url(#ugm-fleur-grad)"
        opacity="0.92"
      />
      {/* Right Sweeping Scroll */}
      <path
        d="M66 31 C78 26 88 16 94 19 C98 21 97 28 91 29 C85 30 80 25 74 31 C84 33 93 38 98 33 C102 29 100 22 106 23"
        stroke="url(#ugm-fleur-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M65 28 C73 21 76 13 80 16 C83 19 78 28 67 31 Z"
        fill="url(#ugm-fleur-grad)"
        opacity="0.92"
      />
      {/* Bottom Diamond Base */}
      <path
        d="M51 36 L60 44 L69 36 L60 32 Z"
        fill="url(#ugm-fleur-grad)"
      />
      <circle cx="14" cy="23" r="2.2" fill="#fff2b8" />
      <circle cx="106" cy="23" r="2.2" fill="#fff2b8" />
    </svg>
    <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#e4b852]/50 to-[#f9e294]/85" aria-hidden="true" />
  </div>
);

export const GalleryReviews: React.FC<GalleryReviewsProps> = ({
  reviews,
  onOpenGallery,
  onOpenAddReview,
}) => {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const previewPhotos = GALLERY_ITEMS.slice(0, 4);
  const safeIdx = reviews.length > 0 ? reviewIdx % reviews.length : 0;
  const activeReview = reviews[safeIdx];

  // Auto-advance reviews smoothly every 4.5s unless hovered/paused
  useEffect(() => {
    if (isPaused || reviews.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideDir('next');
      setReviewIdx((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, reviews.length, reviewIdx]);

  const handlePrev = () => {
    setSlideDir('prev');
    setReviewIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setSlideDir('next');
    setReviewIdx((prev) => (prev + 1) % reviews.length);
  };

  const handleDotSelect = (idx: number) => {
    setSlideDir(idx >= safeIdx ? 'next' : 'prev');
    setReviewIdx(idx);
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 64% 58% at 28% 45%, rgba(228,184,82,0.08) 0%, rgba(8,6,4,0.96) 52%, #040302 100%)',
      }}
    >
      {/* Top Metallic Golden Wave Ribbon */}
      <TopGoldWaveRibbon />

      <div className="relative pt-4 pb-6 sm:pt-6 sm:pb-8">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
            {/* LEFT: Our Gallery */}
            <div id="gallery" className="lg:col-span-7 xl:col-span-8 lg:pr-8 xl:pr-10 flex flex-col">
              {/* Header row matching reference: Crown + Script Title left, Outlined Gold Pill right */}
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div className="flex flex-col items-center sm:items-start">
                  <CrownIcon className="w-7 h-5 mb-0.5 sm:ml-14 drop-shadow-[0_0_12px_rgba(249,226,148,0.5)] animate-crown-float" />
                  <h2 className="font-script text-[44px] sm:text-[54px] leading-[0.9] gold-text whitespace-nowrap drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]">
                    Our Gallery
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenGallery(0)}
                  className="group mb-1.5 rounded-full border-[1.5px] border-[#e4b852]/85 hover:border-[#fff3c0] bg-[#080604]/80 hover:bg-[#e4b852]/18 px-5 py-2 text-[13px] font-medium text-[#f9e294] hover:text-[#fffdf7] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all duration-200 shadow-[0_0_14px_rgba(228,184,82,0.14)] hover:shadow-[0_0_22px_rgba(249,226,148,0.34)]"
                >
                  <span>View All Photos</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* 4 Tall Gold-Rimmed Gallery Cards with Glossy Floor Reflections */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {previewPhotos.map((photo, index) => (
                  <div key={photo.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => onOpenGallery(index)}
                      className="relative block w-full aspect-[1/1.02] rounded-2xl overflow-hidden border-[1.5px] border-[#e4b852]/85 hover:border-[#fff3c0] bg-[#0e0b06] transition-all duration-300 ease-out hover:-translate-y-1.5 cursor-pointer shadow-[0_10px_28px_rgba(0,0,0,0.72),0_0_18px_rgba(228,184,82,0.12)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.82),0_0_28px_rgba(249,226,148,0.36)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294]"
                      aria-label={`Open gallery image: ${photo.title}`}
                    >
                      {/* Top gold edge flare */}
                      <span
                        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent via-[#fff6d2] to-transparent z-20 opacity-85 group-hover:w-28 transition-all duration-300"
                        aria-hidden="true"
                      />

                      {!failedThumbs[photo.id] ? (
                        <img
                          src={photo.image}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbs((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          style={{ objectPosition: photo.objectPosition ?? 'center' }}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#141008]">
                          <Crown className="w-7 h-7 text-[#e4b852]/40" />
                        </div>
                      )}

                      {/* Subtle bottom vignette inside frame */}
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#050402]/45 to-transparent"
                        aria-hidden="true"
                      />
                    </button>

                    {/* Soft glossy obsidian floor reflection beneath card */}
                    {!failedThumbs[photo.id] && (
                      <div
                        className="hidden sm:block relative h-10 mt-1 rounded-t-2xl overflow-hidden pointer-events-none opacity-25 group-hover:opacity-35 transition-opacity duration-300"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 88%)',
                          maskImage:
                            'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 88%)',
                        }}
                        aria-hidden="true"
                      >
                        <img
                          src={photo.image}
                          alt=""
                          className="w-full h-[180%] object-cover -scale-y-100 blur-[1.5px]"
                          style={{ objectPosition: 'center bottom' }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: What Our Clients Say (separated by luminous vertical gold beam) */}
            <div
              id="reviews"
              className="relative lg:col-span-5 xl:col-span-4 lg:pl-8 xl:pl-9 flex flex-col justify-start"
            >
              {/* Luminous vertical gold divider beam on desktop */}
              <div
                className="hidden lg:block absolute left-0 top-0 bottom-4 w-px pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(228,184,82,0.08) 0%, rgba(249,226,148,0.85) 38%, rgba(255,246,208,0.95) 55%, rgba(228,184,82,0.5) 82%, rgba(228,184,82,0) 100%)',
                }}
                aria-hidden="true"
              >
                <span className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[5px] h-20 rounded-full bg-[#fff2b8]/55 blur-[4px]" />
              </div>

              {/* Header row matching reference: Round Quote Icon Bubble + Crown & Script Heading */}
              <div className="flex items-end gap-3 mb-5">
                <div
                  className="w-11 h-11 rounded-full border-[1.8px] border-[#f2cb6e] bg-[#0a0804] flex items-center justify-center shrink-0 mb-1 shadow-[0_0_16px_rgba(228,184,82,0.3)]"
                  aria-hidden="true"
                >
                  <Quote className="w-5 h-5 text-[#f7d982] fill-[#f7d982]/25" strokeWidth={2.2} />
                </div>

                <div className="flex flex-col items-center sm:items-start min-w-0">
                  <CrownIcon className="w-6 h-4 mb-0.5 self-center drop-shadow-[0_0_10px_rgba(249,226,148,0.5)] animate-crown-float" />
                  <h2 className="font-script text-[31px] sm:text-[38px] lg:text-[33px] xl:text-[38px] leading-[0.94] gold-text whitespace-nowrap drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                    What Our Clients Say
                  </h2>
                </div>
              </div>

              {/* Sleek Gold-Rimmed Review Card */}
              {activeReview && (
                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onFocusCapture={() => setIsPaused(true)}
                  onBlurCapture={() => setIsPaused(false)}
                  className="relative rounded-2xl bg-[#070503]/95 border-[1.5px] border-[#e4b852]/80 hover:border-[#fff2b8] hover:shadow-[0_14px_36px_rgba(0,0,0,0.75),0_0_26px_rgba(228,184,82,0.22)] transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between min-h-[210px] shadow-[0_10px_30px_rgba(0,0,0,0.65),0_0_16px_rgba(228,184,82,0.1)] overflow-hidden"
                >
                  {/* Top beveled gold sheen line */}
                  <span
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#fff5cc] to-transparent opacity-90"
                    aria-hidden="true"
                  />

                  <div
                    key={activeReview.id}
                    className={
                      slideDir === 'next' ? 'animate-review-next' : 'animate-review-prev'
                    }
                  >
                    <div className="flex items-center gap-3.5 mb-3.5">
                      {activeReview.avatarImage && !failedAvatars[activeReview.id] ? (
                        <img
                          src={activeReview.avatarImage}
                          alt={activeReview.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedAvatars((prev) => ({
                              ...prev,
                              [activeReview.id]: true,
                            }))
                          }
                          className="w-13 h-13 rounded-full object-cover object-top border-2 border-[#f4cf75] ring-2 ring-[#e4b852]/25 shrink-0 shadow-[0_0_14px_rgba(228,184,82,0.25)]"
                        />
                      ) : (
                        <div
                          className="w-13 h-13 rounded-full flex items-center justify-center text-white text-[22px] font-semibold shrink-0 border-2 border-[#f4cf75] ring-2 ring-[#e4b852]/25 shadow-[0_0_14px_rgba(228,184,82,0.25)]"
                          style={{ backgroundColor: activeReview.avatarColor }}
                          aria-hidden="true"
                        >
                          {activeReview.initial}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[17px] font-semibold text-[#fffdf7] truncate leading-tight">
                          {activeReview.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className="flex items-center gap-0.5"
                            aria-label={`${activeReview.rating} out of 5 stars`}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                style={{ animationDelay: `${star * 55}ms` }}
                                className={`w-4 h-4 animate-star-pop ${
                                  star <= activeReview.rating
                                    ? 'text-[#f5c852] fill-[#f5c852] drop-shadow-[0_0_6px_rgba(245,200,82,0.4)]'
                                    : 'text-[#8e7d58]'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="text-[11.5px] text-[#c9bfa8] whitespace-nowrap">
                            {activeReview.timeAgo}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[14px] leading-[1.6] text-[#f2ece0]/95 line-clamp-3 min-h-[46px]">
                      {activeReview.comment}
                    </p>
                  </div>

                  {/* Carousel Navigation */}
                  <div className="flex items-center justify-between pt-4 mt-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-8 h-8 rounded-full border border-[#e4b852]/75 text-[#f6dc8e] hover:bg-[#e4b852]/18 hover:border-[#fff3c0] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all cursor-pointer"
                      aria-label="Previous review"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {reviews.map((rev, idx) =>
                        idx === safeIdx ? (
                          <button
                            key={rev.id}
                            type="button"
                            onClick={() => handleDotSelect(idx)}
                            className="relative w-6 h-2 rounded-full bg-[#3a3120] overflow-hidden cursor-pointer"
                            aria-label={`View review ${idx + 1} (current)`}
                          >
                            <span
                              key={`prog-${activeReview.id}-${isPaused ? 'p' : 'r'}`}
                              className={`block h-full w-full bg-[#f4c654] rounded-full ${
                                isPaused ? '' : 'animate-review-progress'
                              }`}
                            />
                          </button>
                        ) : (
                          <button
                            key={rev.id}
                            type="button"
                            onClick={() => handleDotSelect(idx)}
                            className="w-2 h-2 rounded-full bg-[#5b503b] hover:bg-[#9c8454] transition-all cursor-pointer"
                            aria-label={`View review ${idx + 1}`}
                          />
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-8 h-8 rounded-full border border-[#e4b852]/75 text-[#f6dc8e] hover:bg-[#e4b852]/18 hover:border-[#fff3c0] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all cursor-pointer"
                      aria-label="Next review"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              <div className="text-right mt-2.5">
                <button
                  type="button"
                  onClick={onOpenAddReview}
                  className="text-[12.5px] font-medium text-[#e8c66d] hover:text-[#fff1b8] underline underline-offset-4 cursor-pointer transition-colors"
                >
                  Write a Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Fleur-de-lis Ornament + Bottom Golden Wave Ribbon */}
      <FleurCrestOrnament />
      <BottomGoldWaveRibbon />
    </section>
  );
};
