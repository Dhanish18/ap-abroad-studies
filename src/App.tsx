import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import ConsultationSection from './components/ConsultationSection';
import DestinationsSection from './components/DestinationsSection';
import FlightLoader from './components/FlightLoader';
import Footer from './components/Footer';
import GoldenPathwaySection from './components/GoldenPathwaySection';
import HeroSection from './components/HeroSection';
import { DestinationModal, WalkthroughModal } from './components/Modals';
import Navbar from './components/Navbar';
import SuccessStoriesSection from './components/SuccessStoriesSection';
import {
  DESTINATIONS,
  type ConsultationBooking,
  type DegreeLevel,
  type Destination,
  type Region,
} from './data/studyData';

const STORAGE_KEY = 'global_pathway_bookings_v1';

function loadSavedBookings(): ConsultationBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeRegion, setActiveRegion] = useState<Region>('Popular');
  const [highlightedDestId, setHighlightedDestId] = useState<string | null>(null);
  const [modalDestination, setModalDestination] = useState<Destination | null>(null);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedDestinationId, setSelectedDestinationId] = useState<string>('uk');
  const [selectedDegree, setSelectedDegree] = useState<DegreeLevel>("Master's");
  const [bookings, setBookings] = useState<ConsultationBooking[]>(() => loadSavedBookings());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookings]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchUniversity = (destId: string, degree: DegreeLevel) => {
    setSelectedDestinationId(destId);
    setSelectedDegree(degree);
    setHighlightedDestId(destId);
    const match = DESTINATIONS.find((d) => d.id === destId);
    if (match) {
      setModalDestination(match);
    }
  };

  const handleBookForDestination = (destId: string, degree?: DegreeLevel) => {
    setSelectedDestinationId(destId);
    if (degree) setSelectedDegree(degree);
    setModalDestination(null);
    scrollToSection('consultation');
  };

  const handleSaveBooking = (booking: ConsultationBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <MotionConfig reducedMotion="user">
      {isLoading && <FlightLoader onComplete={() => setIsLoading(false)} />}
      <div className="min-h-screen bg-[#0b1c38] text-[#f4f7fc] selection:bg-[#e8c872]/35 selection:text-[#f9efc9]">
        <Navbar
          onBookClick={() => scrollToSection('consultation')}
          savedCount={bookings.length}
        />

        <main>
          <HeroSection
            onStartJourney={() => scrollToSection('consultation')}
            onWatchVideo={() => setWalkthroughOpen(true)}
            onSearchUniversity={handleSearchUniversity}
          />

          <GoldenPathwaySection
            onStartConsultation={() => scrollToSection('consultation')}
          />

          <DestinationsSection
            activeRegion={activeRegion}
            onRegionChange={setActiveRegion}
            highlightedDestId={highlightedDestId}
            onExploreDestination={(dest) => setModalDestination(dest)}
          />

          <SuccessStoriesSection
            onPrefillConsultation={(destId, degree) =>
              handleBookForDestination(destId, degree)
            }
          />

          <ConsultationSection
            selectedDestinationId={selectedDestinationId}
            selectedDegree={selectedDegree}
            onDestinationChange={setSelectedDestinationId}
            onDegreeChange={setSelectedDegree}
            bookings={bookings}
            onSaveBooking={handleSaveBooking}
            onDeleteBooking={handleDeleteBooking}
          />
        </main>

        <Footer />

        <DestinationModal
          destination={modalDestination}
          onClose={() => setModalDestination(null)}
          onBookForDestination={(destId) => handleBookForDestination(destId)}
        />

        <WalkthroughModal
          open={walkthroughOpen}
          onClose={() => setWalkthroughOpen(false)}
          onStartConsultation={() => scrollToSection('consultation')}
        />
      </div>
    </MotionConfig>
  );
}
