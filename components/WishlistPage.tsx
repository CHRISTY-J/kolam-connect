'use client';

import { useWishlist } from '@/context/WishlistContext';
import Image from 'next/image';
import { Heart, BookOpen, ArrowLeft } from 'lucide-react';

// Design data (same as in DesignGallery)
const allDesigns = [
  { id: 1, title: 'Traditional Wedding Mandala', price: 1500, category: 'Wedding Kolam', image: '/kolam-1.jpg' },
  { id: 2, title: 'Royal Wedding Design', price: 1800, category: 'Wedding Kolam', image: '/kolam-1.jpg' },
  { id: 3, title: 'Bridal Theme Kolam', price: 1600, category: 'Wedding Kolam', image: '/kolam-2.jpg' },
  { id: 4, title: 'Modern Geometric Rangoli', price: 1200, category: 'Creative Rangoli', image: '/kolam-2.jpg' },
  { id: 5, title: 'Abstract Art Kolam', price: 1300, category: 'Creative Rangoli', image: '/kolam-3.jpg' },
  { id: 6, title: 'Contemporary Fusion', price: 1400, category: 'Creative Rangoli', image: '/kolam-1.jpg' },
  { id: 7, title: 'Festive Peacock Kolam', price: 1350, category: 'Festival Special', image: '/kolam-2.jpg' },
  { id: 8, title: 'Diwali Lights Design', price: 1400, category: 'Festival Special', image: '/kolam-3.jpg' },
  { id: 9, title: 'Pongal Celebration', price: 1250, category: 'Festival Special', image: '/kolam-1.jpg' },
  { id: 10, title: 'Morning Dot Pattern', price: 800, category: 'Simple Daily', image: '/kolam-3.jpg' },
  { id: 11, title: 'Daily Floral Design', price: 900, category: 'Simple Daily', image: '/kolam-2.jpg' },
  { id: 12, title: 'Minimalist Kolam', price: 750, category: 'Simple Daily', image: '/kolam-1.jpg' },
];

interface WishlistPageProps {
  onBack: () => void;
}

export default function WishlistPage({ onBack }: WishlistPageProps) {
  const { favorites, toggleFavorite } = useWishlist();

  const wishlistDesigns = allDesigns.filter(design => favorites.includes(design.id));

  const handleBook = (designId: number) => {
    // Go back to home and scroll to booking form
    const bookingElement = document.getElementById('booking');
    if (bookingElement) {
      onBack();
      setTimeout(() => {
        bookingElement.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-secondary rounded-lg transition"
                aria-label="Go back"
              >
                <ArrowLeft className="w-6 h-6 text-foreground" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Wishlist</h1>
                <p className="text-sm text-muted-foreground">{wishlistDesigns.length} saved designs</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {wishlistDesigns.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Heart className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground text-center max-w-md">
              Start adding your favorite Kolam designs to your wishlist by clicking the heart icon
            </p>
            <button
              onClick={onBack}
              className="mt-8 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Browse Designs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistDesigns.map((design) => (
              <div
                key={design.id}
                className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden flex-1 bg-secondary">
                  <Image
                    src={design.image}
                    alt={design.title}
                    width={400}
                    height={300}
                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-4">
                    <div className="text-center">
                      <p className="text-white text-sm font-medium mb-2">Booking Fee</p>
                      <p className="text-white text-2xl font-bold">₹{design.price}</p>
                    </div>
                  </div>

                  {/* Favorite Heart Button */}
                  <button
                    onClick={() => toggleFavorite(design.id)}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-primary hover:text-white transition-all duration-200 z-10"
                    aria-label="Remove from favorites"
                  >
                    <Heart
                      className="w-5 h-5"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex-1">
                    {design.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{design.category}</p>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          Design Booking Fee
                        </p>
                        <p className="text-xl font-bold text-primary">₹{design.price}</p>
                      </div>
                    </div>

                    {/* Book Design Button */}
                    <button
                      onClick={() => handleBook(design.id)}
                      className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 px-4 rounded-lg transition-all duration-200 group/btn"
                    >
                      <BookOpen className="w-4 h-4 group-hover/btn:translate-x-0.5 transition" />
                      Book Design
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
