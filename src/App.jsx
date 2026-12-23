import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SloganCapsuleSection from './components/SloganCapsuleSection';
import StatsSection from './components/StatsSection';
import DestinationsGrid from './components/DestinationsGrid';
import PackagesSection from './components/PackagesSection';
import FeaturesSection from './components/FeaturesSection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PackageDetailModal from './components/PackageDetailModal';
import BookingModal from './components/BookingModal';
import { MessageSquare, ArrowUp } from 'lucide-react';
import { TOUR_PACKAGES } from './data/toursData';

export default function App() {
  const [nationality, setNationality] = useState('nepali');
  const [activePackageModal, setActivePackageModal] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [splashDone, setSplashDone] = useState(false);

  // Scroll-reveal: attach IntersectionObserver once splash is gone
  useEffect(() => {
    if (!splashDone) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger').forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [splashDone]);

  // Handle open booking from anywhere
  const handleOpenBooking = (pkgOrReservation = null) => {
    if (pkgOrReservation && pkgOrReservation.itinerary) {
      // It's a tour package
      setBookingPrefill({
        package: pkgOrReservation
      });
    } else if (pkgOrReservation && pkgOrReservation.destination) {
      // It's from hero reservation widget
      const matchedPkg = TOUR_PACKAGES.find(
        (p) => p.region.toLowerCase().includes(pkgOrReservation.region?.toLowerCase()) ||
               p.title.toLowerCase().includes(pkgOrReservation.destination?.toLowerCase())
      ) || TOUR_PACKAGES[0];

      setBookingPrefill({
        package: matchedPkg,
        reservation: pkgOrReservation
      });
    } else {
      setBookingPrefill(null);
    }
    setIsBookingOpen(true);
  };

  // Handle destination card click
  const handleSelectDestination = (dest) => {
    // Find closest package or open booking
    const matched = TOUR_PACKAGES.find(
      (p) => p.region.toLowerCase().includes(dest.region.toLowerCase()) ||
             p.title.toLowerCase().includes(dest.name.toLowerCase())
    ) || TOUR_PACKAGES[0];
    setActivePackageModal(matched);
  };

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-500 selection:text-white">

      {/* Splash / Intro Screen */}
      {!splashDone && <SplashScreen onFinish={() => setSplashDone(true)} />}

      {/* Main site — rendered underneath, fades in after splash */}
      <div
        className="transition-opacity duration-700"
        style={{ opacity: splashDone ? 1 : 0 }}
      >
      
      {/* Navigation Header */}
      <Navbar
        nationality={nationality}
        setNationality={setNationality}
        onOpenBooking={() => handleOpenBooking(null)}
      />

      {/* Hero Section */}
      <HeroSection
        nationality={nationality}
        setNationality={setNationality}
        onReserveSubmit={(resData) => handleOpenBooking(resData)}
        onExploreClick={scrollToPackages}
      />

      {/* Typography with Inline Capsule Images (Signature Reference Section) */}
      <SloganCapsuleSection />

      {/* Stats and Story Highlight Section */}
      <StatsSection />

      {/* Experience Our Destination Grid */}
      <DestinationsGrid onSelectDestination={handleSelectDestination} />

      {/* Curated Tour & Travel Packages */}
      <PackagesSection
        nationality={nationality}
        setNationality={setNationality}
        onSelectPackage={(pkg) => setActivePackageModal(pkg)}
        onBookPackage={(pkg) => handleOpenBooking(pkg)}
      />

      {/* Key Core Features & Trust Value */}
      <FeaturesSection />

      {/* Real Reviews & Testimonials */}
      <ReviewsSection />

      {/* FAQ Accordion */}
      <FaqSection />

      {/* Lakeside Pokhara Office & Custom Inquiry */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {activePackageModal && (
        <PackageDetailModal
          packageData={activePackageModal}
          nationality={nationality}
          onClose={() => setActivePackageModal(null)}
          onBookNow={(pkg) => handleOpenBooking(pkg)}
        />
      )}

      {isBookingOpen && (
        <BookingModal
          initialPackage={bookingPrefill?.package}
          initialReservation={bookingPrefill?.reservation}
          nationality={nationality}
          setNationality={setNationality}
          onClose={() => setIsBookingOpen(false)}
        />
      )}

      {/* Floating Action Button: Quick WhatsApp Assistance to Pokhara */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white text-slate-800 shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-transform hover:-translate-y-1"
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <a
          href={`https://wa.me/9779828875551?text=${encodeURIComponent('Namaste! I would like to inquire about a tour package to Sikles / Mustang.')}`}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white pl-4 pr-3 py-2.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <span className="text-xs font-bold hidden sm:inline">Chat with Pokhara Office</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 fill-white" />
          </div>
        </a>
      </div>

      </div> {/* end main site wrapper */}

    </div>
  );
}
