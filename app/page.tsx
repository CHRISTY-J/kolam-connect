'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WishlistProvider } from '@/context/WishlistContext';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import DesignGallery from '@/components/DesignGallery';
import PricingTransparency from '@/components/PricingTransparency';
import HowItWorks from '@/components/HowItWorks';
import ImpactSection from '@/components/ImpactSection';
import BookingSection from '@/components/BookingSection';
import JoinAsArtistForm from '@/components/JoinAsArtistForm';
import WishlistPage from '@/components/WishlistPage';
import Footer from '@/components/Footer';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'home' | 'artist' | 'wishlist'>('home');

  if (currentPage === 'artist') {
    return (
      <WishlistProvider>
        <main className="bg-background text-foreground">
          <JoinAsArtistForm onBack={() => setCurrentPage('home')} />
        </main>
      </WishlistProvider>
    );
  }

  if (currentPage === 'wishlist') {
    return (
      <WishlistProvider>
        <main className="bg-background text-foreground">
          <WishlistPage onBack={() => setCurrentPage('home')} />
        </main>
      </WishlistProvider>
    );
  }

  return (
    <WishlistProvider>
      <main className="bg-background text-foreground">
        <Navigation onJoinClick={() => setCurrentPage('artist')} onWishlistClick={() => setCurrentPage('wishlist')} />
        <HeroSection onJoinClick={() => setCurrentPage('artist')} />
        <DesignGallery />
        <PricingTransparency />
        <HowItWorks />
        <ImpactSection />
        <BookingSection />
        <Footer />
      </main>
    </WishlistProvider>
  );
}
