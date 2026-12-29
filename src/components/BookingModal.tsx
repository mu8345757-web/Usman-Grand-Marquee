import React, { useState, useEffect } from 'react';
import { X, Calendar, Calculator, CheckCircle2, Trash2, Phone, ArrowRight } from 'lucide-react';
import { Booking, PACKAGES, VENUE_INFO } from '../data';
import { CrownIcon } from './GoldOrnament';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEventType?: string;
  initialTab?: 'book' | 'saved';
  bookings: Booking[];
  onAddBooking: (booking: Booking) => void;
  onDeleteBooking: (id: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialEventType,
  initialTab = 'book',
  bookings,
  onAddBooking,
  onDeleteBooking,
}) => {
  const [tab, setTab] = useState<'book' | 'saved'>(initialTab);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState(initialEventType || 'Wedding Ceremony');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState(300);
  const [packageType, setPackageType] = useState(PACKAGES[1].name);
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      if (initialEventType) setEventType(initialEventType);
      setSubmitted(false);
    }
  }, [isOpen, initialEventType, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPkg = PACKAGES.find((p) => p.name === packageType) ?? PACKAGES[1];
  const totalEstimate = guestCount * selectedPkg.pricePerHead;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !eventDate) return;

    const newBooking: Booking = {
      id: `UGM-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      eventType,
      eventDate,
      guestCount,
      packageType,
      specialRequests: specialRequests.trim(),
      createdAt: new Date().toLocaleDateString(),
      status: 'Pending',
      totalEstimate,
    };

    onAddBooking(newBooking);
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setSpecialRequests('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#0a0805] border border-[#e4b852]/55 shadow-2xl overflow-hidden animate-modal-in my-6">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e4b852]/25 flex items-center justify-between bg-[#070503]">
          <div className="flex items-center gap-3">
            <CrownIcon className="w-7 h-4 shrink-0" />
            <div>
              <h3 className="font-display font-bold text-[20px] text-[#fffdf7] leading-tight">
                Book Your Event
              </h3>
              <p className="text-[12px] text-[#d9c79b]">
                Millat Town, Faisalabad · {VENUE_INFO.phone}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#e4b852]/40 text-[#f5d980] hover:bg-[#e4b852]/15 inline-flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-6 pt-4 flex items-center gap-2 border-b border-[#e4b852]/15">
          <button
            type="button"
            onClick={() => {
              setTab('book');
              setSubmitted(false);
            }}
            className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
              tab === 'book'
                ? 'border-[#e4b852] text-[#f9e294]'
                : 'border-transparent text-[#b8ae99] hover:text-[#fffdf7]'
            }`}
          >
            New Reservation
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors cursor-pointer tabular-nums ${
              tab === 'saved'
                ? 'border-[#e4b852] text-[#f9e294]'
                : 'border-transparent text-[#b8ae99] hover:text-[#fffdf7]'
            }`}
          >
            Saved Requests ({bookings.length})
          </button>
        </div>

        {tab === 'saved' ? (
          <div className="p-6 max-h-[65vh] overflow-y-auto space-y-4">
            {bookings.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <Calendar className="w-10 h-10 text-[#e4b852]/35 mx-auto" />
                <p className="text-[15px] text-[#efe8d8]">No reservation requests saved yet.</p>
                <p className="text-[13px] text-[#9e947e]">
                  Submit your preferred date and guest count to receive a confirmation call.
                </p>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl bg-[#050402] border border-[#e4b852]/30 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11.5px] text-[#e4b852] tabular-nums">{b.id} · {b.status}</p>
                      <h4 className="font-display font-semibold text-[17px] text-[#fffdf7]">
                        {b.eventType}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.id)}
                      className="text-[12px] text-[#e08b8b] hover:text-[#ffaaaa] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[13px] text-[#dfd7c5] tabular-nums">
                    <span>Name: {b.fullName}</span>
                    <span>Date: {b.eventDate}</span>
                    <span>Phone: {b.phone}</span>
                    <span>Guests: {b.guestCount}</span>
                    <span>Package: {b.packageType}</span>
                    <span className="text-[#f5d980] font-semibold">
                      Est. PKR {b.totalEstimate.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : submitted ? (
          <div className="p-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#f0c75e] mx-auto" />
            <h4 className="font-display font-bold text-[24px] text-[#fffdf7]">
              Reservation Request Received
            </h4>
            <p className="text-[14px] text-[#dfd7c5] max-w-md mx-auto leading-relaxed">
              Thank you for choosing Usman Grand Marquee. Our event team will contact you shortly to confirm hall availability and final menu details.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setTab('saved')}
                className="gold-btn px-5 py-2.5 rounded-full text-[13px] font-semibold cursor-pointer"
              >
                View Saved Requests
              </button>
              <a
                href={VENUE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-[#e4b852]/60 text-[#f5d980] text-[13px] font-medium hover:bg-[#e4b852]/10 inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Usman Tariq"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0325 7910222"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                  Event Type *
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
                >
                  <option value="Wedding Ceremony">Wedding Ceremony</option>
                  <option value="Birthday Parties">Birthday Parties</option>
                  <option value="Corporate Events">Corporate Events</option>
                  <option value="Social Gatherings">Social Gatherings</option>
                  <option value="Mehndi / Mayoon">Mehndi / Mayoon</option>
                </select>
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                  Catering Package
                </label>
                <select
                  value={packageType}
                  onChange={(e) => setPackageType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.name}>
                      {pkg.name} (PKR {pkg.pricePerHead.toLocaleString()}/head)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-2 tabular-nums">
                  Guests: <span className="text-[#f5d980] font-semibold">{guestCount}</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={1200}
                  step={50}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-[#e4b852] cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#e7dcc4] mb-1.5">
                Email (optional) & Special Notes
              </label>
              <input
                type="text"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Stage theme preferences, menu requests, or timing notes..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#050402] border border-[#e4b852]/30 text-[14px] text-[#fffdf7] focus:outline-none focus:border-[#f4cf75]"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#050402] border border-[#e4b852]/35 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-[#f0c75e] shrink-0" />
                <div>
                  <p className="text-[12px] text-[#c7bba3] tabular-nums">
                    Estimated Total · {guestCount} Guests
                  </p>
                  <p className="text-[11.5px] text-[#9e947e]">{selectedPkg.summary}</p>
                </div>
              </div>
              <p className="font-display font-bold text-[22px] text-[#f7db86] tabular-nums">
                PKR {totalEstimate.toLocaleString()}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-[#e4b852]/30 text-[#dfd7c5] hover:bg-[#e4b852]/10 text-[13px] font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="gold-btn px-6 py-2.5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Submit Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
