import React from 'react';
import { MapPin, Phone, Clock, Heart } from 'lucide-react';
import { LogoMark } from './GoldOrnament';
import { VENUE_INFO } from '../data';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#050402] text-[#ece4d4] border-t border-[#e4b852]/35">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-center">
          {/* Logo */}
          <div className="lg:col-span-2 flex justify-center lg:justify-start">
            <LogoMark compact />
          </div>

          {/* Address */}
          <a
            href={VENUE_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-4 flex items-center justify-center lg:justify-start gap-2.5 lg:border-l lg:border-[#e4b852]/25 lg:pl-6 text-[13px] text-[#efe8d8]/92 hover:text-[#f8de8c] transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#f4cf75] shrink-0" aria-hidden="true" />
            <span>{VENUE_INFO.address}</span>
          </a>

          {/* Phone */}
          <div className="lg:col-span-2 flex items-center justify-center lg:justify-start gap-2.5 lg:border-l lg:border-[#e4b852]/25 lg:pl-5 text-[13px]">
            <Phone className="w-4 h-4 text-[#f4cf75] shrink-0" aria-hidden="true" />
            <a
              href={VENUE_INFO.phoneHref}
              className="hover:text-[#f8de8c] transition-colors whitespace-nowrap tabular-nums"
            >
              {VENUE_INFO.phone}
            </a>
          </div>

          {/* Hours */}
          <div className="lg:col-span-2 flex items-center justify-center lg:justify-start gap-2.5 lg:border-l lg:border-[#e4b852]/25 lg:pl-5 text-[13px] text-[#efe8d8]/90">
            <Clock className="w-4 h-4 text-[#f4cf75] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{VENUE_INFO.hours}</span>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-end gap-2">
            <span className="text-[12.5px] font-medium text-[#fffdf7]">Follow Us</span>
            <div className="flex items-center gap-2">
              <a
                href={VENUE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usman Grand Marquee on Facebook"
                title="Facebook — Usman Grand Marquee Millat Town"
                className="w-8 h-8 rounded-full gold-btn inline-flex items-center justify-center text-[13px] font-bold hover:scale-110 transition-transform"
              >
                f
              </a>
              <a
                href={VENUE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usman Grand Marquee on Instagram"
                title="Instagram — Usman Grand Marquee Faisalabad"
                className="w-8 h-8 rounded-full gold-btn inline-flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={VENUE_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usman Grand Marquee on YouTube"
                title="YouTube — Usman Grand Marquee Faisalabad"
                className="w-8 h-8 rounded-full gold-btn inline-flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M10 8.5L16 12L10 15.5V8.5Z" />
                </svg>
              </a>
              <a
                href={VENUE_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usman Grand Marquee on TikTok"
                title="TikTok — Usman Grand Marquee Fsd"
                className="w-8 h-8 rounded-full gold-btn inline-flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M14.5 3h2.4c.2 1.8 1.2 3.1 3.1 3.4v2.4c-1.2 0-2.3-.4-3.2-1v6.2a5.2 5.2 0 1 1-4.5-5.1v2.5a2.7 2.7 0 1 0 2.2 2.6V3Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Line */}
      <div className="border-t border-[#e4b852]/20 py-3.5 px-4 text-center">
        <p className="text-[12px] text-[#c7bba3] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>© 2026 Usman Grand Marquee. All Rights Reserved.</span>
          <span className="text-[#e4b852]/50" aria-hidden="true">|</span>
          <span className="inline-flex items-center gap-1">
            Designed with <Heart className="w-3 h-3 text-[#d94a4a] fill-[#d94a4a]" aria-hidden="true" /> for your special moments.
          </span>
          <span className="text-[#e4b852]/50" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-[#e8c66d] hover:underline cursor-pointer"
          >
            Manage Bookings
          </button>
        </p>
      </div>
    </footer>
  );
};
