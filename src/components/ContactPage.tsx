import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Copy,
  Check,
  Navigation,
} from 'lucide-react';
import { Booking, IMAGES, PACKAGES, VENUE_INFO } from '../data';
import {
  CrownIcon,
  GoldFloralSprig,
  GoldRibbonDivider,
  WeddingRingsIcon,
} from './GoldOrnament';
import { MarqueeHeroBackdrop } from './MarqueeHeroBackdrop';

interface ContactPageProps {
  onAddBooking: (booking: Booking) => void;
}

const FAQ_ITEMS = [
  {
    q: 'How can I book a date?',
    a: 'Submit the inquiry form above, call us at +92 325 7910222, or visit Usman Grand Marquee on Millat Road to confirm hall availability and reserve your event date.',
  },
  {
    q: 'Is parking available?',
    a: 'Yes. We provide spacious, well-lit, and secure on-site parking with trained attendants for wedding convoys and corporate guests.',
  },
  {
    q: 'Is the hall air-conditioned?',
    a: 'Yes. Our main banquet hall, bridal suite, and VIP lounges are fully centrally air-conditioned with uninterrupted backup power.',
  },
  {
    q: 'Can I visit before booking?',
    a: 'Absolutely. You are welcome to visit us any day before 10 PM to inspect the hall seating, stage setups, lighting, and discuss customized packages.',
  },
];

const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Usman+Grand+Marquee+Millat+Rd+Millat+Town+Faisalabad+Pakistan';

export const ContactPage: React.FC<ContactPageProps> = ({ onAddBooking }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const handleCopyAddress = () => {
    try {
      navigator.clipboard?.writeText(VENUE_INFO.address);
    } catch {
      /* ignore clipboard refusal */
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) return;

    const selectedEventType = eventType || 'Wedding Ceremony';
    const selectedDate = eventDate || 'Flexible Date';
    const guestCount = Math.max(50, Number(guests) || 250);
    const guestDisplay = guests.trim() ? guests.trim() : `${guestCount} (approx)`;
    const trimmedMessage = message.trim();
    const est = guestCount * PACKAGES[1].pricePerHead;

    onAddBooking({
      id: `UGM-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: trimmedName,
      phone: trimmedPhone,
      email: '',
      eventType: selectedEventType,
      eventDate: selectedDate,
      guestCount,
      packageType: PACKAGES[1].name,
      specialRequests: trimmedMessage,
      createdAt: new Date().toLocaleDateString(),
      status: 'Pending',
      totalEstimate: est,
    });

    const whatsappLines = [
      'Assalam-o-Alaikum Usman Grand Marquee!',
      '',
      `*Name:* ${trimmedName}`,
      `*Phone:* ${trimmedPhone}`,
      `*Event Type:* ${selectedEventType}`,
      `*Event Date:* ${selectedDate}`,
      `*Number of Guests:* ${guestDisplay}`,
      ...(trimmedMessage ? [`*Message:* ${trimmedMessage}`] : []),
    ];
    const whatsappUrl = `https://wa.me/923257910222?text=${encodeURIComponent(whatsappLines.join('\n'))}`;

    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);

    // Open WhatsApp via a native anchor click (avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setName('');
    setPhone('');
    setEventType('');
    setEventDate('');
    setGuests('');
    setMessage('');
  };

  return (
    <div className="bg-[#060402] text-[#fffdf7] overflow-hidden">
      {/* 1. COMPACT CONTACT US HERO BANNER */}
      <section className="relative bg-[#050402] min-h-[290px] sm:min-h-[340px] flex items-center overflow-hidden">
        <MarqueeHeroBackdrop variant="compact" bottomFadeColor="#060402" />

        <GoldFloralSprig className="hidden md:block absolute -left-8 bottom-3 w-[160px] opacity-75" />

        <div className="relative z-10 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-[460px] flex flex-col items-center text-center">
            <h1 className="leading-[0.86]">
              <span className="block font-script text-[66px] sm:text-[82px] gold-text drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
                Contact
              </span>
              <span className="block font-display font-bold text-[44px] sm:text-[54px] text-[#fffdf7] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] -mt-1">
                Us
              </span>
            </h1>

            <div className="flex items-center justify-center gap-2.5 w-40 my-2.5" aria-hidden="true">
              <span className="flex-1 gold-line-left" />
              <CrownIcon className="w-6 h-4 shrink-0" />
              <span className="flex-1 gold-line-right" />
            </div>

            <p className="font-display italic font-semibold text-[18px] sm:text-[20px] text-[#fff6df]">
              We&apos;d Love to Hear From You
            </p>

            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#ebe3d2]/90 max-w-[360px] mt-1.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Get in touch with us to plan your wedding, party or special event.
            </p>
          </div>
        </div>

        {/* Sweeping metallic gold ribbon wave along hero bottom */}
        <div className="absolute inset-x-0 -bottom-2 z-20 pointer-events-none">
          <GoldRibbonDivider className="h-[36px] sm:h-[48px]" />
        </div>
      </section>

      {/* 2. 4 CONTACT INFO CARDS */}
      <section className="relative bg-[#060402] pt-6 pb-5">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 px-4 py-4 flex flex-col items-center text-center">
              <MapPin className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.8} aria-hidden="true" />
              <h2 className="text-[14px] font-bold text-[#f5d980]">Our Address</h2>
              <p className="text-[12.5px] text-[#f0e9da] mt-0.5 leading-snug">
                Millat Rd, Millat Town, Faisalabad
              </p>
            </div>

            <a
              href={VENUE_INFO.phoneHref}
              className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 hover:border-[#fff0b3] transition-colors px-4 py-4 flex flex-col items-center text-center"
            >
              <Phone className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.8} aria-hidden="true" />
              <h2 className="text-[14px] font-bold text-[#f5d980]">Call Us</h2>
              <p className="text-[13px] text-[#f0e9da] mt-0.5 tabular-nums">
                {VENUE_INFO.phone}
              </p>
            </a>

            <a
              href={VENUE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 hover:border-[#fff0b3] transition-colors px-4 py-4 flex flex-col items-center text-center"
            >
              <MessageCircle className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.8} aria-hidden="true" />
              <h2 className="text-[14px] font-bold text-[#f5d980]">WhatsApp</h2>
              <p className="text-[13px] text-[#f0e9da] mt-0.5 tabular-nums">
                {VENUE_INFO.phone}
              </p>
            </a>

            <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 px-4 py-4 flex flex-col items-center text-center">
              <Clock className="w-8 h-8 text-[#f4cf75] mb-1.5" strokeWidth={1.8} aria-hidden="true" />
              <h2 className="text-[14px] font-bold text-[#f5d980]">Timing</h2>
              <p className="text-[12.5px] text-[#f0e9da] mt-0.5">
                Open, Closes 10 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEND US A MESSAGE & FIND US (SIDE-BY-SIDE) */}
      <section className="relative bg-[#060402] pb-5">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            {/* LEFT: Send Us a Message Form */}
            <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 p-5 sm:p-6 flex flex-col">
              <div className="flex flex-col items-center text-center mb-4">
                <h2 className="font-display font-bold text-[26px] sm:text-[29px] leading-tight text-[#fffdf7]">
                  Send Us a Message
                </h2>
                <div className="flex items-center justify-center gap-2.5 w-44 mt-1" aria-hidden="true">
                  <span className="flex-1 gold-line-left" />
                  <CrownIcon className="w-6 h-4 shrink-0" />
                  <span className="flex-1 gold-line-right" />
                </div>
              </div>

              {submitted && (
                <div className="mb-3 px-4 py-3 rounded-lg bg-[#e4b852]/15 border border-[#e4b852]/55 text-[#f9e294] text-[13px] flex flex-col sm:flex-row items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 text-center sm:text-left">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message ready on WhatsApp!</span>
                  </div>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366] text-[#051a0c] text-[12.5px] font-bold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3 flex-1 flex flex-col">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f9e294]"
                />

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f9e294]"
                />

                <div className="relative">
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] focus:outline-none focus:border-[#f9e294]"
                  >
                    <option value="">Event Type</option>
                    <option value="Wedding Ceremony">Wedding Ceremony</option>
                    <option value="Mehndi / Mayoon">Mehndi / Mayoon</option>
                    <option value="Birthday Parties">Birthday Parties</option>
                    <option value="Corporate Events">Corporate Events</option>
                    <option value="Social Gatherings">Social Gatherings</option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#f4cf75] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative">
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    aria-label="Event Date"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] focus:outline-none focus:border-[#f9e294] [color-scheme:dark]"
                  />
                  <Calendar
                    className="w-4 h-4 text-[#f4cf75] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 hidden"
                    aria-hidden="true"
                  />
                </div>

                <input
                  type="number"
                  min={50}
                  max={1500}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder="Number of Guests"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f9e294] tabular-nums"
                />

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d0a07] border border-[#e4b852]/45 text-[13.5px] text-[#fffdf7] placeholder:text-[#bfb59f] focus:outline-none focus:border-[#f9e294] resize-none flex-1"
                />

                <div className="flex justify-center pt-1.5">
                  <button
                    type="submit"
                    className="gold-btn px-10 py-2.5 rounded-full inline-flex items-center gap-2 text-[14px] font-bold text-[#100a03] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT: Find Us Map Card */}
            <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 p-5 sm:p-6 flex flex-col">
              <div className="flex flex-col items-center text-center mb-4">
                <h2 className="font-display font-bold text-[26px] sm:text-[29px] leading-tight text-[#fffdf7]">
                  Find Us
                </h2>
                <div className="flex items-center justify-center gap-2.5 w-44 mt-1" aria-hidden="true">
                  <span className="flex-1 gold-line-left" />
                  <CrownIcon className="w-6 h-4 shrink-0 animate-crown-float" />
                  <span className="flex-1 gold-line-right" />
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden border border-[#e4b852]/65 bg-[#12100d] flex-1 min-h-[320px] shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
                {!failed.map ? (
                  <img
                    src={IMAGES.darkGoldMap}
                    alt="Map showing Usman Grand Marquee location on Millat Road, Faisalabad"
                    referrerPolicy="no-referrer"
                    onError={() => setFailed((p) => ({ ...p, map: true }))}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-[#171410]" />
                )}

                {/* Subtle luxury vignette framing the golden roads */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 48% 40%, rgba(4,3,2,0) 20%, rgba(4,3,2,0.58) 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(6,4,2,0.94) 0%, rgba(6,4,2,0.62) 55%, rgba(6,4,2,0) 100%)',
                  }}
                />

                {/* Top-right Landmark Chip */}
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#090704]/85 backdrop-blur-md border border-[#e4b852]/65 text-[#f9e294] text-[11.5px] font-semibold inline-flex items-center gap-1.5 shadow-lg">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>756-1 · Millat Town</span>
                </div>

                {/* Animated Gold Beacon Pin + Label Badge */}
                <div className="absolute left-1/2 top-[39%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 pointer-events-none">
                  <div className="relative flex flex-col items-center drop-shadow-[0_6px_16px_rgba(0,0,0,0.9)]">
                    {/* Dual pulsing radar rings */}
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#f9e294]/70 animate-map-pulse" />
                    <span
                      style={{ animationDelay: '1.2s' }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#e4b852]/55 animate-map-pulse"
                    />
                    <div className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-b from-[#fae296] to-[#cf972f] flex items-center justify-center border-2 border-[#0a0805] shadow-[0_0_20px_rgba(244,207,117,0.5)]">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#0a0805]" />
                    </div>
                    <div className="relative z-10 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#cf972f] -mt-1.5" />
                  </div>
                  <div className="px-3.5 py-2 rounded-lg bg-[#090704]/92 backdrop-blur-md border border-[#e4b852]/80 shadow-xl">
                    <p className="text-[#fffdf7] text-[13px] font-bold leading-tight whitespace-nowrap">
                      Usman Grand Marquee
                    </p>
                    <p className="text-[#e8c66d] text-[10.5px] leading-tight mt-0.5 whitespace-nowrap">
                      Millat Road, Faisalabad
                    </p>
                  </div>
                </div>

                {/* Bottom Frosted Venue Concierge Strip */}
                <div className="absolute inset-x-3 bottom-3 rounded-lg bg-[#090704]/88 backdrop-blur-md border border-[#e4b852]/45 px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#fffdf7] truncate">
                      Millat Rd, Millat Town, Faisalabad
                    </p>
                    <p className="text-[11px] text-[#d9cfb8] flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-[#f4cf75] shrink-0" aria-hidden="true" />
                      <span>Open Daily · Closes 10 PM</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="px-2.5 py-1.5 rounded-md border border-[#e4b852]/55 bg-[#161108] hover:bg-[#e4b852]/18 text-[#f9e294] text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    aria-label="Copy venue address"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-btn px-8 py-2.5 rounded-full inline-flex items-center gap-2 text-[14px] font-bold text-[#100a03]"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.phoneHref}
                  className="px-6 py-2.5 rounded-full border border-[#e4b852]/70 bg-[#0d0a07] text-[#fffdf7] hover:bg-[#e4b852]/15 hover:border-[#f9e294] transition-colors inline-flex items-center gap-2 text-[13.5px] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#f4cf75]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="relative bg-[#060402] pb-6">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#090704] border-[1.5px] border-[#e4b852]/70 p-5 sm:p-6">
            <div className="flex flex-col items-center text-center mb-4">
              <h2 className="font-display font-bold text-[25px] sm:text-[29px] leading-tight text-[#fffdf7]">
                Frequently Asked Questions
              </h2>
              <div className="flex items-center justify-center gap-2.5 w-48 mt-1" aria-hidden="true">
                <span className="flex-1 gold-line-left" />
                <CrownIcon className="w-6 h-4 shrink-0" />
                <span className="flex-1 gold-line-right" />
              </div>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-lg bg-[#0d0a07] border border-[#e4b852]/40 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between gap-4 text-left text-[14px] font-medium text-[#fffdf7] hover:text-[#f9e294] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#f4cf75] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-[13px] leading-[1.6] text-[#dfd6c3] border-t border-[#e4b852]/15 pt-2.5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. LET'S PLAN YOUR SPECIAL DAY! GOLD BANNER */}
      <section className="relative cta-gold-ribbon py-6 sm:py-7 overflow-hidden border-y border-[#fae296]/70">
        <GoldFloralSprig className="hidden sm:block absolute -left-8 -bottom-6 w-[180px] opacity-40" />
        <GoldFloralSprig flip className="hidden sm:block absolute -right-8 -bottom-6 w-[180px] opacity-40" />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <WeddingRingsIcon className="w-16 h-12 drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)] shrink-0" />
            <h2 className="font-script text-[44px] sm:text-[54px] leading-[0.95] text-[#140d04]">
              Let&apos;s Plan Your Special Day!
            </h2>
          </div>

          <a
            href={VENUE_INFO.phoneHref}
            className="px-8 py-3 rounded-full bg-[#090704] border border-[#2a1c08] text-[#fffdf7] hover:bg-[#1a1308] transition-colors inline-flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.25)]"
          >
            <span>Call Now</span>
            <ArrowRight className="w-4 h-4 text-[#f5d980]" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
