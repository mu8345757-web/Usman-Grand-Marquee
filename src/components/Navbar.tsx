import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Users,
  Settings,
  Image as ImageIcon,
  Star,
  Mail,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { LogoMark } from './GoldOrnament';
import { SERVICES_PAGE_ITEMS, ServiceItem } from '../data';

export type PageView = 'home' | 'about' | 'services' | 'gallery' | 'reviews' | 'contact';

interface NavbarProps {
  currentPage: PageView;
  activeSection: string;
  onSelectPage: (page: PageView, sectionId?: string) => void;
  onOpenBooking: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onSelectPage,
  onOpenBooking,
  onSelectService,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const linkClass = (active: boolean) =>
    active
      ? 'gold-btn px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer'
      : 'px-2.5 py-1.5 rounded-full inline-flex items-center gap-1.5 text-[13px] font-medium text-[#f5eedf]/92 hover:text-[#fff0b3] hover:bg-[#e4b852]/12 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <header className="sticky top-0 z-50 bg-[#050402]/94 backdrop-blur-md border-b border-[#e4b852]/28 shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
        {/* Left: Crown Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectPage('home', 'home');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e4b852] rounded-lg py-1 shrink-0"
          aria-label="Usman Grand Marquee Home"
        >
          <LogoMark />
        </a>

        {/* Center: All 6 Exact Pages */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-3.5" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => onSelectPage('home', 'home')}
            className={linkClass(currentPage === 'home')}
          >
            <Home
              className={`w-3.5 h-3.5 ${currentPage === 'home' ? 'text-[#100b04]' : 'text-[#e4b852]'}`}
              aria-hidden="true"
            />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPage('about', 'about')}
            className={linkClass(currentPage === 'about')}
          >
            <Users
              className={`w-3.5 h-3.5 ${currentPage === 'about' ? 'text-[#100b04]' : 'text-[#e4b852]'}`}
              aria-hidden="true"
            />
            <span>About Us</span>
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => {
                if (currentPage !== 'services') {
                  onSelectPage('services', 'services');
                } else {
                  setServicesOpen((prev) => !prev);
                }
              }}
              onMouseEnter={() => setServicesOpen(true)}
              className={linkClass(currentPage === 'services')}
              aria-expanded={servicesOpen}
            >
              <Settings
                className={`w-3.5 h-3.5 ${currentPage === 'services' ? 'text-[#100b04]' : 'text-[#e4b852]'}`}
                aria-hidden="true"
              />
              <span>Our Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                onMouseLeave={() => setServicesOpen(false)}
                className="absolute left-0 top-full mt-2 w-56 rounded-xl bg-[#0b0805] border border-[#e4b852]/40 shadow-2xl py-1.5 animate-modal-in z-50"
              >
                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(false);
                    onSelectPage('services', 'services');
                  }}
                  className="w-full text-left px-4 py-2 text-[13px] font-medium text-[#f5d980] hover:bg-[#e4b852]/10 border-b border-[#e4b852]/15 cursor-pointer"
                >
                  All Services Page
                </button>
                {SERVICES_PAGE_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setServicesOpen(false);
                      onSelectService(item);
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#f5eedf]/90 hover:text-[#f8de8c] hover:bg-[#e4b852]/10 transition-colors cursor-pointer"
                  >
                    {item.fullTitle}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectPage('gallery', 'gallery')}
            className={linkClass(currentPage === 'gallery')}
          >
            <ImageIcon
              className={`w-3.5 h-3.5 ${currentPage === 'gallery' ? 'text-[#100b04]' : 'text-[#e4b852]'}`}
              aria-hidden="true"
            />
            <span>Gallery</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPage('reviews', 'reviews')}
            className={linkClass(currentPage === 'reviews')}
          >
            <Star
              className={`w-3.5 h-3.5 ${
                currentPage === 'reviews' ? 'text-[#100b04] fill-[#100b04]' : 'text-[#e4b852] fill-[#e4b852]'
              }`}
              aria-hidden="true"
            />
            <span>Reviews</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPage('contact', 'contact')}
            className={linkClass(currentPage === 'contact')}
          >
            <Mail
              className={`w-3.5 h-3.5 ${currentPage === 'contact' ? 'text-[#100b04]' : 'text-[#e4b852]'}`}
              aria-hidden="true"
            />
            <span>Contact</span>
          </button>
        </nav>

        {/* Right: Book Now Gold Pill */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex gold-btn items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full border border-[#e4b852]/50 bg-[#0d0a06] text-[#f5d980] inline-flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#080604] border-t border-[#e4b852]/25 px-4 py-4 space-y-1.5 animate-modal-in">
          {(
            [
              { label: 'Home', page: 'home' },
              { label: 'About Us', page: 'about' },
              { label: 'Our Services', page: 'services' },
              { label: 'Gallery', page: 'gallery' },
              { label: 'Reviews', page: 'reviews' },
              { label: 'Contact', page: 'contact' },
            ] as { label: string; page: PageView }[]
          ).map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectPage(item.page, item.page);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${
                currentPage === item.page
                  ? 'gold-btn font-semibold'
                  : 'text-[#f5eedf] hover:bg-[#e4b852]/10'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full gold-btn py-3 rounded-full text-[14px] font-semibold flex items-center justify-center gap-2"
            >
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
