import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Check, Calendar } from 'lucide-react';
import { ServiceItem, IMAGES, VENUE_INFO } from '../data';
import { CrownIcon } from './GoldOrnament';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  isAboutOpen: boolean;
  onClose: () => void;
  onBookEvent: (eventType?: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  isAboutOpen,
  onClose,
  onBookEvent,
}) => {
  const isOpen = Boolean(service || isAboutOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isAbout = !service && isAboutOpen;
  const title = isAbout ? 'Usman Grand Marquee' : service!.fullTitle;
  const image = isAbout ? IMAGES.banquetHall : service!.image;
  const description = isAbout
    ? 'Located on Millat Road in Millat Town, Faisalabad, Usman Grand Marquee offers climate-controlled luxury halls, crystal chandelier lighting, custom floral stages, ample valet parking, and attentive event coordination for up to 1,200 guests.'
    : service!.description;
  const features = isAbout
    ? [
        'Grand red carpet entrance with illuminated facade',
        'Full central air conditioning & uninterrupted backup power',
        'Spacious banquet hall for up to 1,200 seated guests',
        'Dedicated bridal suite, stage customization & secure parking',
      ]
    : service!.features;
  const metaLine = isAbout
    ? `${VENUE_INFO.hours} · ${VENUE_INFO.phone}`
    : `${service!.startingPrice} starting · ${service!.capacity}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl bg-[#0a0805] border border-[#e4b852]/55 overflow-hidden shadow-2xl animate-modal-in">
        <div className="relative aspect-[16/9] bg-[#120e08]">
          <img
            src={image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0805] via-transparent to-black/30" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/75 border border-[#e4b852]/50 text-[#f9e294] hover:bg-[#e4b852] hover:text-black transition-colors inline-flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CrownIcon className="w-5 h-3.5" />
              <span className="text-[12px] text-[#e8c66d] tabular-nums">{metaLine}</span>
            </div>
            <h3 className="font-display font-bold text-[26px] text-[#fffdf7]">{title}</h3>
            <p className="text-[14px] leading-[1.6] text-[#e5ddcd] mt-1.5">{description}</p>
          </div>

          <ul className="space-y-2 border-t border-[#e4b852]/20 pt-4">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-[#f0e9da]">
                <Check className="w-4 h-4 text-[#f0c75e] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#e4b852]/35 text-[#e5ddcd] text-[13px] font-medium hover:bg-[#e4b852]/10 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const targetType = isAbout ? 'Wedding Ceremony' : service!.fullTitle;
                onClose();
                onBookEvent(targetType);
              }}
              className="gold-btn px-6 py-2.5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book This Event</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface GalleryLightboxProps {
  isOpen: boolean;
  initialIndex: number;
  items: { id: string; title: string; category: string; image: string; objectPosition?: string }[];
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  isOpen,
  initialIndex,
  items,
  onClose,
}) => {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, items.length, onClose]);

  if (!isOpen || items.length === 0) return null;
  const current = items[index % items.length];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl rounded-2xl bg-[#0a0805] border border-[#e4b852]/50 overflow-hidden shadow-2xl animate-modal-in">
        <div className="px-5 py-3.5 border-b border-[#e4b852]/20 flex items-center justify-between">
          <div>
            <p className="text-[12px] text-[#e4b852] tabular-nums">
              {index + 1} / {items.length} · {current.category}
            </p>
            <h3 className="font-display font-semibold text-[18px] text-[#fffdf7]">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#e4b852]/40 text-[#f5d980] hover:bg-[#e4b852] hover:text-black inline-flex items-center justify-center cursor-pointer"
            aria-label="Close gallery"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative bg-black aspect-[16/10] flex items-center justify-center overflow-hidden">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.objectPosition ?? 'center' }}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-[#e4b852]/60 text-[#f9e294] hover:bg-[#e4b852] hover:text-black inline-flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Previous photo"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-[#e4b852]/60 text-[#f9e294] hover:bg-[#e4b852] hover:text-black inline-flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Next photo"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3.5 flex items-center gap-2 overflow-x-auto bg-[#070503]">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                i === index
                  ? 'border-[#f9e294] ring-1 ring-[#f9e294]'
                  : 'border-[#e4b852]/25 opacity-65 hover:opacity-100'
              }`}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                style={{ objectPosition: item.objectPosition ?? 'center' }}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
