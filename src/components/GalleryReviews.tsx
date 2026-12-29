import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Star, Sparkles, Crown } from 'lucide-react';
import { GALLERY_ITEMS, Review } from '../data';
import { CrownIcon, GoldWaveTop } from './GoldOrnament';

interface GalleryReviewsProps {
  reviews: Review[];
  onOpenGallery: (initialIndex?: number) => void;
  onOpenAddReview: () => void;
}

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
    <section className="relative bg-[#050402]">
      <GoldWaveTop className="h-[34px] sm:h-[46px]" />

      <div className="bg-[#080604] pt-2 pb-12 sm:pb-16">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Our Gallery */}
            <div id="gallery" className="lg:col-span-8">
              <div className="flex items-end gap-3 mb-4">
                <Sparkles className="w-4 h-4 text-[#f5d77d] mb-2.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col items-center">
                  <CrownIcon className="w-5 h-3.5 -mb-0.5" />
                  <h2 className="font-script text-[36px] sm:text-[42px] leading-none gold-text whitespace-nowrap">
                    Our Gallery
                  </h2>
                </div>
                <span className="flex-1 gold-line-right mb-3" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {previewPhotos.map((photo, index) => (
                  <div key={photo.id} className="relative group">
                    <button
                      type="button"
                      onClick={() => onOpenGallery(index)}
                      className="block w-full aspect-[5/4] rounded-xl overflow-hidden border border-[#e4b852]/55 hover:border-[#f9e294] bg-[#0e0b06] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e294]"
                      aria-label={`Open gallery image: ${photo.title}`}
                    >
                      {!failedThumbs[photo.id] ? (
                        <img
                          src={photo.image}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbs((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          style={{ objectPosition: photo.objectPosition ?? 'center' }}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#141008]">
                          <Crown className="w-7 h-7 text-[#e4b852]/40" />
                        </div>
                      )}
                    </button>

                    {/* Gold "View All Photos" pill overlapping the bottom of the first photo just like the reference */}
                    {index === 0 && (
                      <button
                        type="button"
                        onClick={() => onOpenGallery(0)}
                        className="gold-btn absolute left-1/2 -translate-x-1/2 -bottom-3.5 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer z-10 shadow-lg"
                      >
                        <span>View All Photos</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: What Our Clients Say */}
            <div id="reviews" className="lg:col-span-4 mt-4 lg:mt-0 lg:border-l lg:border-[#e4b852]/25 lg:pl-7">
              <div className="flex flex-col items-center mb-3.5">
                <CrownIcon className="w-5 h-3.5 mb-0.5" />
                <div className="flex items-center gap-2.5 w-full">
                  <span className="flex-1 gold-line-left" aria-hidden="true" />
                  <h2 className="font-script text-[32px] sm:text-[36px] leading-none gold-text whitespace-nowrap shrink-0">
                    What Our Clients Say
                  </h2>
                  <span className="flex-1 gold-line-right" aria-hidden="true" />
                </div>
              </div>

              {activeReview && (
                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onFocusCapture={() => setIsPaused(true)}
                  onBlurCapture={() => setIsPaused(false)}
                  className="rounded-2xl bg-[#060503] border border-[#e4b852]/45 hover:border-[#f9e294]/80 hover:shadow-[0_12px_32px_rgba(228,184,82,0.16)] transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between min-h-[164px] shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden"
                >
                  <div
                    key={activeReview.id}
                    className={
                      slideDir === 'next' ? 'animate-review-next' : 'animate-review-prev'
                    }
                  >
                    <div className="flex items-center gap-3 mb-2.5">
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
                          className="w-10 h-10 rounded-full object-cover object-top border border-[#e4b852]/60 shrink-0"
                        />
                      ) : (
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[16px] font-semibold shrink-0 border border-[#e4b852]/30"
                          style={{ backgroundColor: activeReview.avatarColor }}
                          aria-hidden="true"
                        >
                          {activeReview.initial}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-[#fffdf7] truncate leading-tight">
                          {activeReview.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div
                            className="flex items-center gap-0.5"
                            aria-label={`${activeReview.rating} out of 5 stars`}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                style={{ animationDelay: `${star * 55}ms` }}
                                className={`w-3.5 h-3.5 animate-star-pop ${
                                  star <= activeReview.rating
                                    ? 'text-[#f4c654] fill-[#f4c654]'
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

                    <p className="text-[13px] leading-[1.55] text-[#f0e9da]/92 line-clamp-3 min-h-[40px]">
                      {activeReview.comment}
                    </p>
                  </div>

                  {/* Carousel Navigation */}
                  <div className="flex items-center justify-between pt-3 mt-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-7 h-7 rounded-full border border-[#e4b852]/55 text-[#f6dc8e] hover:bg-[#e4b852]/18 hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all cursor-pointer"
                      aria-label="Previous review"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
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
                            className="w-2 h-2 rounded-full bg-[#4f4635] hover:bg-[#8c7851] transition-all cursor-pointer"
                            aria-label={`View review ${idx + 1}`}
                          />
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-7 h-7 rounded-full border border-[#e4b852]/55 text-[#f6dc8e] hover:bg-[#e4b852]/18 hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all cursor-pointer"
                      aria-label="Next review"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              <div className="text-right mt-2">
                <button
                  type="button"
                  onClick={onOpenAddReview}
                  className="text-[12px] text-[#e8c66d] hover:text-[#fff1b8] underline underline-offset-4 cursor-pointer"
                >
                  Write a Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
