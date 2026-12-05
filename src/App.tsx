import { useEffect, useState } from 'react';
import { AboutAndPackages } from './components/AboutAndPackages';
import { DestinationsAndVehicles } from './components/DestinationsAndVehicles';
import { HeroSection } from './components/HeroSection';
import { GalleryLightboxModal, PackageDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ReviewsAndBooking } from './components/ReviewsAndBooking';
import { WhyCustomAndGallery } from './components/WhyCustomAndGallery';
import {
  Destination,
  GALLERY_ITEMS,
  GalleryItem,
  GuestReview,
  INITIAL_REVIEWS,
  TourPackage,
  VehicleOption,
} from './data/everwillData';

const REVIEWS_STORAGE_KEY = 'everwill_tour_guest_reviews_v1';

export default function App() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [activeSelectionLabel, setActiveSelectionLabel] = useState<string | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState('');

  const [activePackageModal, setActivePackageModal] = useState<TourPackage | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);

  const [reviews, setReviews] = useState<GuestReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors and use initial reviews
    }
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquirePackage = (pkg: TourPackage) => {
    setActivePackageModal(null);
    setActiveSelectionLabel(pkg.title);
    setInquiryMessage(
      `I would like to discover more and request a private quote for the "${pkg.title}" package (${pkg.duration}).`,
    );
    scrollToContact();
  };

  const handleSelectDestination = (dest: Destination) => {
    setActiveSelectionLabel(dest.name);
    setInquiryMessage(
      `I would like to include ${dest.name} (${dest.region}) in my private Sri Lanka tour itinerary.`,
    );
    scrollToContact();
  };

  const handleSelectVehicle = (vehicle: VehicleOption) => {
    setSelectedVehicleId(vehicle.id);
    setActiveSelectionLabel(vehicle.name);
    setInquiryMessage(
      `I would like to request private chauffeur transportation using the ${vehicle.name} (${vehicle.tag}).`,
    );
    scrollToContact();
  };

  const handleToggleInterest = (label: string) => {
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleRequestPersonalizedItinerary = () => {
    if (selectedInterests.length > 0) {
      setActiveSelectionLabel(selectedInterests.join(', '));
      setInquiryMessage(
        `I would like a customized Sri Lanka itinerary focusing on: ${selectedInterests.join(', ')}.`,
      );
    } else {
      setActiveSelectionLabel('Custom Private Itinerary');
      setInquiryMessage('I would like to request a personalized private Sri Lanka itinerary.');
    }
    scrollToContact();
  };

  const handleAddReview = (newReview: Omit<GuestReview, 'id'>) => {
    setReviews((prev) => [
      ...prev,
      {
        ...newReview,
        id: `rev-${Date.now()}`,
      },
    ]);
  };

  const handleOpenGalleryItem = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    if (idx !== -1) setActiveGalleryIndex(idx);
  };

  const activeGalleryItem =
    activeGalleryIndex !== null ? GALLERY_ITEMS[activeGalleryIndex] ?? null : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutAndPackages onDiscoverPackage={(pkg) => setActivePackageModal(pkg)} />
        <DestinationsAndVehicles
          selectedVehicleId={selectedVehicleId}
          onSelectDestination={handleSelectDestination}
          onSelectVehicle={handleSelectVehicle}
        />
        <WhyCustomAndGallery
          selectedInterests={selectedInterests}
          onToggleInterest={handleToggleInterest}
          onRequestPersonalizedItinerary={handleRequestPersonalizedItinerary}
          onOpenGalleryItem={handleOpenGalleryItem}
        />
        <ReviewsAndBooking
          reviews={reviews}
          onAddReview={handleAddReview}
          inquiryMessage={inquiryMessage}
          onInquiryMessageChange={setInquiryMessage}
          activeSelectionLabel={activeSelectionLabel}
          onClearSelection={() => {
            setActiveSelectionLabel(null);
            setSelectedVehicleId(null);
          }}
        />
      </main>

      <PackageDetailModal
        pkg={activePackageModal}
        onClose={() => setActivePackageModal(null)}
        onInquirePackage={handleInquirePackage}
      />

      <GalleryLightboxModal
        item={activeGalleryItem}
        onClose={() => setActiveGalleryIndex(null)}
        onPrev={() =>
          setActiveGalleryIndex((prev) =>
            prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
          )
        }
        onNext={() =>
          setActiveGalleryIndex((prev) =>
            prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
          )
        }
      />
    </div>
  );
}
