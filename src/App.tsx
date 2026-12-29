import { useState, useEffect } from 'react';
import { Navbar, PageView } from './components/Navbar';
import { ContactPage } from './components/ContactPage';
import { ReviewsPage } from './components/ReviewsPage';
import { GalleryPage } from './components/GalleryPage';
import { ServicesPage } from './components/ServicesPage';
import { AboutPage } from './components/AboutPage';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { Services } from './components/Services';
import { GalleryReviews } from './components/GalleryReviews';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ServiceDetailModal, GalleryLightbox } from './components/ServiceDetailModal';
import { VirtualTourModal } from './components/VirtualTourModal';
import { AddReviewModal } from './components/AddReviewModal';
import {
  Booking,
  GALLERY_ITEMS,
  GALLERY_PAGE_ITEMS,
  INITIAL_REVIEWS,
  Review,
  ServiceItem,
} from './data';

const BOOKINGS_STORAGE_KEY = 'usman_marquee_bookings_v2';
const REVIEWS_STORAGE_KEY = 'usman_marquee_reviews_v4';

type LightboxItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  objectPosition?: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeSection, setActiveSection] = useState('home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTab, setBookingTab] = useState<'book' | 'saved'>('book');
  const [bookingEventType, setBookingEventType] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryInitialIdx, setGalleryInitialIdx] = useState(0);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>(GALLERY_ITEMS);
  const [tourOpen, setTourOpen] = useState(false);
  const [addReviewOpen, setAddReviewOpen] = useState(false);

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      /* ignore storage errors */
    }
    return [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      localStorage.removeItem('usman_marquee_reviews_v3');
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      /* ignore storage errors */
    }
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      /* ignore */
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      /* ignore */
    }
  }, [reviews]);

  const handleSelectPage = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);
    setActiveSection(sectionId ?? page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = (eventType?: string, tab: 'book' | 'saved' = 'book') => {
    setBookingEventType(eventType);
    setBookingTab(tab);
    setBookingOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#050402] text-[#fffdf7] flex flex-col">
      <Navbar
        currentPage={currentPage}
        activeSection={activeSection}
        onSelectPage={handleSelectPage}
        onOpenBooking={() => openBooking(undefined, 'book')}
        onSelectService={(service) => setSelectedService(service)}
      />

      <main className="flex-1">
        {currentPage === 'contact' ? (
          <ContactPage onAddBooking={(b) => setBookings((prev) => [b, ...prev])} />
        ) : currentPage === 'reviews' ? (
          <ReviewsPage
            reviews={reviews}
            onAddReview={(rev) => setReviews((prev) => [rev, ...prev])}
            onOpenBooking={() => openBooking(undefined, 'book')}
          />
        ) : currentPage === 'gallery' ? (
          <GalleryPage
            onOpenLightbox={(items, idx) => {
              setLightboxItems(
                items.map((it) => ({
                  id: it.id,
                  title: it.title,
                  category: it.categoryLabel,
                  image: it.image,
                  objectPosition: it.objectPosition,
                }))
              );
              setGalleryInitialIdx(idx);
              setGalleryOpen(true);
            }}
            onOpenBooking={() => openBooking(undefined, 'book')}
          />
        ) : currentPage === 'services' ? (
          <ServicesPage
            onSelectService={(service) => setSelectedService(service)}
            onOpenBooking={(type) => openBooking(type, 'book')}
          />
        ) : currentPage === 'about' ? (
          <AboutPage
            reviews={reviews}
            onLearnMore={() => setAboutModalOpen(true)}
            onOpenGallery={(idx = 0) => {
              setLightboxItems(GALLERY_ITEMS);
              setGalleryInitialIdx(idx);
              setGalleryOpen(true);
            }}
            onOpenBooking={() => openBooking(undefined, 'book')}
          />
        ) : (
          <>
            <Hero
              onOpenBooking={() => openBooking(undefined, 'book')}
              onOpenVideo={() => setTourOpen(true)}
            />

            <Highlights />

            <About onLearnMore={() => handleSelectPage('about', 'about')} />

            <Services onSelectService={(service) => setSelectedService(service)} />

            <GalleryReviews
              reviews={reviews}
              onOpenGallery={(idx = 0) => {
                setLightboxItems(
                  GALLERY_PAGE_ITEMS.map((it) => ({
                    id: it.id,
                    title: it.title,
                    category: it.categoryLabel,
                    image: it.image,
                    objectPosition: it.objectPosition,
                  }))
                );
                setGalleryInitialIdx(idx);
                setGalleryOpen(true);
              }}
              onOpenAddReview={() => setAddReviewOpen(true)}
            />

            <CtaBanner onOpenBooking={() => handleSelectPage('contact', 'contact')} />
          </>
        )}
      </main>

      <Footer onOpenBooking={() => openBooking(undefined, 'saved')} />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialEventType={bookingEventType}
        initialTab={bookingTab}
        bookings={bookings}
        onAddBooking={(b) => setBookings((prev) => [b, ...prev])}
        onDeleteBooking={(id) =>
          setBookings((prev) => prev.filter((item) => item.id !== id))
        }
      />

      <ServiceDetailModal
        service={selectedService}
        isAboutOpen={aboutModalOpen}
        onClose={() => {
          setSelectedService(null);
          setAboutModalOpen(false);
        }}
        onBookEvent={(type) => openBooking(type, 'book')}
      />

      <GalleryLightbox
        isOpen={galleryOpen}
        initialIndex={galleryInitialIdx}
        items={lightboxItems}
        onClose={() => setGalleryOpen(false)}
      />

      <VirtualTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onBookEvent={() => openBooking(undefined, 'book')}
      />

      <AddReviewModal
        isOpen={addReviewOpen}
        onClose={() => setAddReviewOpen(false)}
        onSubmitReview={(review) => setReviews((prev) => [review, ...prev])}
      />
    </div>
  );
}
