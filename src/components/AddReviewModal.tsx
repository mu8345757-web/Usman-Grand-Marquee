import React, { useState, useEffect } from 'react';
import { X, Star } from 'lucide-react';
import { Review } from '../data';
import { CrownIcon } from './GoldOrnament';

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: Review) => void;
}

export const AddReviewModal: React.FC<AddReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview,
}) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    onSubmitReview({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      initial: name.trim().charAt(0).toUpperCase(),
      avatarColor: '#2563c2',
      rating,
      timeAgo: 'Just now',
      comment: comment.trim(),
    });
    setName('');
    setRating(5);
    setComment('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0a0805] border border-[#e4b852]/55 shadow-2xl overflow-hidden animate-modal-in">
        <div className="px-5 py-4 border-b border-[#e4b852]/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CrownIcon className="w-6 h-4" />
            <h3 className="font-display font-bold text-[20px] text-[#fffdf7]">
              Share Your Review
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#e4b852]/40 text-[#f5d980] hover:bg-[#e4b852]/15 inline-flex items-center justify-center cursor-pointer"
            aria-label="Close review modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ali Raza"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
              Rating
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'text-[#f4c654] fill-[#f4c654]'
                        : 'text-[#6c6047]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
              Your Feedback *
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your honest experience with setup, food, and service..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-[#e4b852]/30 text-[#dfd7c5] text-[13px] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="gold-btn px-5 py-2 rounded-full text-[13px] font-semibold cursor-pointer"
            >
              Post Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
