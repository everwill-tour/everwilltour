import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DestinationsSection } from './components/DestinationsSection';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyUsSection } from './components/WhyUsSection';
import type { FleetVehicle } from './data/everwillData';

export default function App() {
  const [preferredDestinations, setPreferredDestinations] = useState('');
  const [preferredVehicle, setPreferredVehicle] = useState<FleetVehicle['value']>('Large SUV');
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (packageName: string) => {
    setPreferredDestinations(`${packageName} (Custom Itinerary)`);
    scrollToContact();
  };

  const handleSelectVehicle = (vehicle: FleetVehicle['value']) => {
    setPreferredVehicle(vehicle);
    scrollToContact();
  };

  const handleToggleDestination = (destName: string) => {
    setSelectedDestinations((prev) => {
      const next = prev.includes(destName)
        ? prev.filter((item) => item !== destName)
        : [...prev, destName];
      setPreferredDestinations(next.join(', '));
      return next;
    });
  };

  const handleDestinationsInputChange = (value: string) => {
    setPreferredDestinations(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <DestinationsSection
          selectedDestinations={selectedDestinations}
          onToggleDestination={handleToggleDestination}
        />
        <FleetSection onSelectVehicle={handleSelectVehicle} />
        <WhyUsSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection
          preferredDestinations={preferredDestinations}
          preferredVehicle={preferredVehicle}
          onChangeDestinations={handleDestinationsInputChange}
          onChangeVehicle={setPreferredVehicle}
        />
      </main>
      <Footer />
    </div>
  );
}
