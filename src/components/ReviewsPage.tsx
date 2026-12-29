import React, { useState } from 'react';
import {
  Star,
  Users,
  Trophy,
  ThumbsUp,
  Share2,
  LayoutGrid,
  Cake,
  Briefcase,
  UtensilsCrossed,
  Armchair,
  User,
  MessageSquare,
  Send,
  Calendar,
  ArrowRight,
  Check,
} from 'lucide-react';
import { IMAGES, Review, ReviewCategory } from '../data';
import {
  CrownIcon,
  GoldFloralSprig,
  GoldWaveTop,
  WeddingRingsIcon,
} from './GoldOrnament';
import { MarqueeHeroBackdrop } from './MarqueeHeroBackdrop';

interface ReviewsPageProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
  onOpenBooking: () => void;
}

type FilterOption = 'all' | ReviewCategory;

const FILTER_BUTTONS: {
  id: FilterOption;
  label: string;
  icon: 'grid' | 'rings' | 'cake' | 'briefcase' | 'food' | 'sofa';
}[] = [
  { id: 'all', label: 'All Reviews', icon: 'grid' },
  { id: 'wedding', label: 'Wedding', icon: 'rings' },
  { id: 'birthday', label: 'Birthday', icon: 'cake' },
  { id: 'corporate', label: 'Corporate', icon: 'briefcase' },
  { id: 'food', label: 'Food', icon: 'food' },
  { id: 'setup', label: 'Setup', icon: 'sofa' },
];

const RATING_BARS = [
  { stars: 5, count: 22, widthPct: 100 },
  { stars: 4, count: 12, widthPct: 55 },
  { stars: 3, count: 6, widthPct: 28 },
  { stars: 2, count: 4, widthPct: 18 },
  { stars: 1, count: 4, widthPct: 18 },
];

const TabIcon: React.FC<{
  type: 'grid' | 'rings' | 'cake' | 'briefcase' | 'food' | 'sofa';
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
    case 'food':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'sofa':
      return <Armchair className={className} aria-hidden="true" />;
  }
};

export const ReviewsPage: React.FC<ReviewsPageProps> = ({
  reviews,
  onAddReview,
  onOpenBooking,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  // Share Your Experience form state
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const visibleReviews =
    filter === 'all'
      ? reviews
      : reviews.filter((r) => (r.category ?? 'wedding') === filter);

  const extraReviewsCount = Math.max(0, reviews.length - 6);
  const totalReviewCount = 48 + extraReviewsCount;

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (rev: Review) => {
    const text = `"${rev.comment}" — ${rev.name} (${rev.rating}/5) at Usman Grand Marquee`;
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      /* ignore clipboard refusal */
    }
    setSharedId(rev.id);
    window.setTimeout(() => setSharedId(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const colors = ['#7e3fa8', '#1f8a4c', '#2563c2', '#9c6e21', '#8d3da3'];
    onAddReview({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      initial: name.trim().charAt(0).toUpperCase(),
      avatarColor: colors[reviews.length % colors.length],
      category: 'wedding',
      rating,
      timeAgo: 'Just now',
      comment: comment.trim(),
    });

    setName('');
    setComment('');
    setRating(5);
    setFilter('all');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <div className="bg-[#060402] text-[#fffdf7] overflow-hidden">
      {/* 1. COMPACT OUR REVIEWS HERO BANNER */}
      <section className="relative bg-[#050402] min-h-[270px] sm:min-h-[325px] flex items-center overflow-hidden">
        <MarqueeHeroBackdrop variant="compact" bottomFadeColor="#060402" />

        <GoldFloralSprig className="hidden md:block absolute -left-8 top-2 w-[170px] opacity-85" />
        <GoldFloralSprig className="hidden md:block absolute -left-10 bottom-4 w-[155px] opacity-70 rotate-12" />

        <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-[500px] flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-2.5 w-44 mb-1" aria-hidden="true">
              <span className="flex-1 gold-line-left" />
              <CrownIcon className="w-7 h-4 shrink-0" />
              <span className="flex-1 gold-line-right" />
            </div>

            <h1 className="font-script text-[62px] sm:text-[78px] leading-[0.88] gold-text drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
              Our Reviews
            </h1>

            <p className="font-display italic font-semibold text-[21px] sm:text-[24px] text-[#fff6df] mt-1">
              What Our Clients Say
            </p>

            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#ebe3d2]/90 max-w-[390px] mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Your happiness is our success. Here&apos;s what our valued clients have to say about their experience at Usman Grand Marquee.
            </p>
          </div>
        </div>
      </section>

      {/* 2. RATING SUMMARY DASHBOARD + FILTER PILLS */}
      <section className="relative -mt-8 sm:-mt-11 z-20">
        <GoldWaveTop className="h-[34px] sm:h-[46px]" />

        <div className="bg-[#080604] pb-6">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            {/* Rating Summary Box */}
            <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 px-5 sm:px-7 py-5 shadow-[0_0_24px_rgba(228,184,82,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left: Overall Score */}
                <div className="lg:col-span-3 flex flex-col items-center text-center lg:border-r lg:border-[#e4b852]/25 lg:pr-5">
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Star className="w-9 h-9 text-[#f6cc5e] fill-[#f6cc5e]" aria-hidden="true" />
                    <span className="font-sans font-bold text-[44px] sm:text-[48px] leading-none text-[#fffdf7]">
                      3.8
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5" aria-label="3.8 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-5 h-5 ${
                          s <= 4
                            ? 'text-[#f6cc5e] fill-[#f6cc5e]'
                            : 'text-[#6c6556] fill-[#6c6556]'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-[12.5px] text-[#e8dfce]/90 mt-1.5 tabular-nums">
                    Based on {totalReviewCount} Reviews
                  </p>
                </div>

                {/* Middle: Star Breakdown Bars */}
                <div className="lg:col-span-4 space-y-1.5 lg:border-r lg:border-[#e4b852]/25 lg:pr-6">
                  {RATING_BARS.map((row) => (
                    <div key={row.stars} className="flex items-center gap-2.5 text-[12.5px] tabular-nums">
                      <span className="w-3 text-right text-[#f5eedf]">{row.stars}</span>
                      <Star className="w-3.5 h-3.5 text-[#f6cc5e] fill-[#f6cc5e] shrink-0" aria-hidden="true" />
                      <div className="flex-1 h-2.5 rounded-full bg-[#241d11] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${row.widthPct}%`,
                            background: 'linear-gradient(90deg, #e5b243 0%, #fae193 100%)',
                          }}
                        />
                      </div>
                      <span className="w-6 text-right text-[#f5eedf]">{row.count}</span>
                    </div>
                  ))}
                </div>

                {/* Right: 3 Trust KPIs */}
                <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
                  <div className="flex flex-col items-center px-2">
                    <Users className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.7} aria-hidden="true" />
                    <p className="font-display font-bold text-[19px] sm:text-[21px] text-[#f5d980] leading-tight tabular-nums">
                      1000+
                    </p>
                    <p className="text-[11.5px] text-[#ebe3d2]/90">Happy Clients</p>
                  </div>

                  <div className="flex flex-col items-center px-2 border-l border-[#e4b852]/25">
                    <Trophy className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.7} aria-hidden="true" />
                    <p className="font-display font-bold text-[19px] sm:text-[21px] text-[#f5d980] leading-tight tabular-nums">
                      5 Years
                    </p>
                    <p className="text-[11.5px] text-[#ebe3d2]/90">of Excellence</p>
                  </div>

                  <div className="flex flex-col items-center px-2 border-l border-[#e4b852]/25">
                    <ThumbsUp className="w-8 h-8 text-[#f4cf75] mb-1.5 fill-[#f4cf75]" strokeWidth={1.5} aria-hidden="true" />
                    <p className="font-display font-bold text-[19px] sm:text-[21px] text-[#f5d980] leading-tight tabular-nums">
                      {totalReviewCount}+
                    </p>
                    <p className="text-[11.5px] text-[#ebe3d2]/90">Reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Category Filter Pills */}
            <div className="flex items-center justify-start lg:justify-center gap-3 overflow-x-auto pb-1">
              {FILTER_BUTTONS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-5 py-2 rounded-full inline-flex items-center gap-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'gold-btn font-semibold text-[#100b04]'
                        : 'bg-[#090704] border border-[#e4b852]/65 text-[#f5eedf] hover:border-[#fff0b3] hover:bg-[#e4b852]/12 hover:-translate-y-0.5'
                    }`}
                  >
                    <TabIcon
                      type={tab.icon}
                      className={`w-4 h-4 ${isActive ? 'text-[#100b04]' : 'text-[#f4cf75]'}`}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3x2 CLIENT REVIEW CARDS GRID */}
      <section className="relative bg-[#080604] pb-8 overflow-hidden">
        <GoldFloralSprig className="hidden lg:block absolute -left-10 top-6 w-[160px] opacity-55" />
        <GoldFloralSprig flip className="hidden lg:block absolute -right-10 top-6 w-[160px] opacity-55" />

        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {visibleReviews.length === 0 ? (
            <div className="py-10 text-center text-[#d8ceb8] rounded-xl border border-[#e4b852]/30 bg-[#0a0805]">
              No reviews in this category yet. Share your experience below!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleReviews.map((rev) => {
                const isLiked = Boolean(likedIds[rev.id]);
                const isShared = sharedId === rev.id;
                const isExpanded = Boolean(expandedIds[rev.id]);
                const showPhoto = Boolean(rev.avatarImage && !failedAvatars[rev.id]);

                return (
                  <article
                    key={rev.id}
                    className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/65 hover:border-[#fff0b3] hover:bg-gradient-to-b hover:from-[#e4b852]/10 hover:to-[#090704] hover:shadow-[0_12px_28px_rgba(0,0,0,0.6),0_0_22px_rgba(228,184,82,0.18)] hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col justify-between shadow-[0_6px_20px_rgba(0,0,0,0.45)] min-h-[168px]"
                  >
                    <div className="flex items-start gap-3">
                      {/* Avatar */}
                      <div
                        className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center text-white font-semibold text-[26px] shrink-0 border border-[#e4b852]/40"
                        style={{ backgroundColor: rev.avatarColor }}
                      >
                        {showPhoto ? (
                          <img
                            src={rev.avatarImage}
                            alt={rev.name}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedAvatars((prev) => ({ ...prev, [rev.id]: true }))
                            }
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <span>{rev.initial}</span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-sans font-bold text-[15.5px] text-[#fffdf7] leading-tight">
                          {rev.name}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= rev.rating
                                    ? 'text-[#f6cc5e] fill-[#f6cc5e]'
                                    : 'text-[#6c6556] fill-[#6c6556]'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="text-[11.5px] text-[#cfc5af] whitespace-nowrap">
                            {rev.timeAgo}
                          </span>
                        </div>

                        <p className="text-[13px] leading-[1.45] text-[#f2ecdf]/92 mt-1.5">
                          {isExpanded && rev.fullComment ? rev.fullComment : rev.comment}
                        </p>

                        {rev.fullComment && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedIds((p) => ({ ...p, [rev.id]: !p[rev.id] }))
                            }
                            className="text-[11.5px] text-[#f0cb6d] hover:text-[#fff1b8] mt-1 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{isExpanded ? 'Show less' : 'Read more →'}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Action row: Like & Share */}
                    <div className="flex items-center justify-center gap-6 pt-3 mt-2 border-t border-[#e4b852]/15 text-[12.5px]">
                      <button
                        type="button"
                        onClick={() => handleToggleLike(rev.id)}
                        className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isLiked ? 'text-[#f6cc5e] font-semibold' : 'text-[#eae2d1] hover:text-[#f6cc5e]'
                        }`}
                      >
                        <ThumbsUp
                          className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#f6cc5e]' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isLiked ? 'Liked' : 'Like'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShare(rev)}
                        className="inline-flex items-center gap-1.5 text-[#eae2d1] hover:text-[#f6cc5e] transition-colors cursor-pointer"
                      >
                        {isShared ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#f6cc5e]" aria-hidden="true" />
                            <span className="text-[#f6cc5e]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Share</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. SHARE YOUR EXPERIENCE SPLIT FORM PANEL */}
      <section className="relative bg-[#070503] pb-8 pt-2">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden bg-[#090704] border-[1.5px] border-[#e4b852]/70 grid grid-cols-1 lg:grid-cols-12 shadow-[0_0_24px_rgba(228,184,82,0.1)]">
            {/* Left: Crystal Star Award Trophy */}
            <div className="lg:col-span-4 relative bg-[#120d06] min-h-[220px]">
              {!failedAvatars.trophy ? (
                <img
                  src={IMAGES.trophyAward}
                  alt="Usman Grand Marquee crystal star excellence trophy"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatars((p) => ({ ...p, trophy: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Trophy className="w-16 h-16 text-[#f4cf75]" />
                </div>
              )}
              <div
                className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#090704] to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Right: Review Submission Form */}
            <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-center">
              <div className="text-center mb-4">
                <div className="flex items-center justify-center gap-2.5">
                  <CrownIcon className="w-6 h-4 shrink-0" />
                  <h2 className="font-display italic font-bold text-[26px] sm:text-[30px] leading-none gold-text">
                    Share Your Experience
                  </h2>
                </div>
                <p className="font-display italic text-[13.5px] sm:text-[14.5px] text-[#f4efe4]/90 mt-1">
                  Your feedback helps us to serve you better.
                </p>
              </div>

              {submittedNotice && (
                <div className="mb-3 px-4 py-2 rounded-lg bg-[#e4b852]/15 border border-[#e4b852]/50 text-[#f9e294] text-[13px] text-center">
                  Thank you! Your review has been posted above.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <User
                    className="w-4 h-4 text-[#f4cf75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#12100d] border border-[#e4b852]/35 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f6cc5e]"
                  />
                </div>

                <div className="relative">
                  <MessageSquare
                    className="w-4 h-4 text-[#f4cf75] absolute left-3.5 top-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <textarea
                    required
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Your Review * — Write your review here..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#12100d] border border-[#e4b852]/35 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f6cc5e] resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-1.5" role="group" aria-label="Select rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                        aria-label={`Rate ${star} out of 5`}
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= rating
                              ? 'text-[#f6cc5e] fill-[#f6cc5e]'
                              : 'text-[#5b5344]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="gold-btn w-full sm:w-auto px-10 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-[14px] font-bold text-[#100a03] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THANK YOU FOR TRUSTING US! GOLD BANNER */}
      <section className="relative cta-gold-ribbon py-6 sm:py-7 overflow-hidden border-y border-[#fae296]/70">
        <GoldFloralSprig className="hidden sm:block absolute -left-8 -bottom-6 w-[180px] opacity-40" />
        <GoldFloralSprig flip className="hidden sm:block absolute -right-8 -bottom-6 w-[180px] opacity-40" />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <h2 className="font-script text-[42px] sm:text-[50px] leading-[0.95] text-[#140d04]">
              Thank You for Trusting Us!
            </h2>
            <p className="text-[14px] sm:text-[15.5px] font-medium text-[#211607] mt-0.5">
              We are always grateful for your kind words and support.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="gold-btn border border-[#3d2807]/50 px-7 py-3 rounded-full inline-flex items-center gap-2 text-[14px] font-bold text-[#100a03] whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Your Event Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
