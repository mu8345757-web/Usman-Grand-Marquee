import React, { useState, useEffect } from 'react';
import { X, Pause, Play, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, VENUE_INFO } from '../data';
import { CrownIcon } from './GoldOrnament';

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookEvent: () => void;
}

export const VirtualTourModal: React.FC<VirtualTourModalProps> = ({
  isOpen,
  onClose,
  onBookEvent,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setSlideIdx(0);
    setIsPlaying(true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const current = GALLERY_ITEMS[slideIdx];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl rounded-2xl bg-[#0a0805] border border-[#e4b852]/55 overflow-hidden shadow-2xl animate-modal-in">
        <div className="px-5 py-3.5 border-b border-[#e4b852]/25 flex items-center justify-between bg-[#060402]">
          <div className="flex items-center gap-2.5">
            <CrownIcon className="w-6 h-4" />
            <div>
              <h3 className="font-display font-bold text-[18px] text-[#fffdf7]">
                Usman Grand Marquee · Venue Showcase
              </h3>
              <p className="text-[11.5px] text-[#d6c59c]">{VENUE_INFO.address}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#e4b852]/40 text-[#f5d980] hover:bg-[#e4b852] hover:text-black inline-flex items-center justify-center cursor-pointer"
            aria-label="Close showcase"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-video bg-black overflow-hidden">
          <img
            key={current.id}
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.objectPosition ?? 'center' }}
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#f5d980] tabular-nums">
                Scene {slideIdx + 1} of {GALLERY_ITEMS.length}
              </p>
              <h4 className="font-display font-bold text-[22px] text-[#fffdf7]">
                {current.title}
              </h4>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="px-4 py-2 rounded-full border border-[#e4b852]/65 bg-black/65 text-[#fffdf7] text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#e4b852]/20"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookEvent();
                }}
                className="gold-btn px-5 py-2 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Book Event</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
