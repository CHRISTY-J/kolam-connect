'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, BookOpen } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

// Extended design gallery with categories
const allDesigns = [
  // Wedding Kolam
  {
    id: 1,
    title: 'Traditional Wedding Mandala',
    price: 1500,
    category: 'Wedding Kolam',
    image: '/elephant.jpg',
  },
  {
    id: 2,
    title: 'Royal Wedding Design',
    price: 1800,
    category: 'Wedding Kolam',
    image: '/krishna.jpg',
  },
  {
    id: 3,
    title: 'Bridal Theme Kolam',
    price: 1600,
    category: 'Wedding Kolam',
    image: '/downLoad(11).jpg',
  },
  
  // Creative Rangoli
  {
    id: 4,
    title: 'Modern Geometric Rangoli',
    price: 1200,
    category: 'Creative Rangoli',
    image: '/kolam-2.jpg',
  },
  {
    id: 5,
    title: 'Abstract Art Kolam',
    price: 1300,
    category: 'Creative Rangoli',
    image: '/kolam-3.jpg',
  },
  {
    id: 6,
    title: 'Contemporary Fusion',
    price: 1400,
    category: 'Creative Rangoli',
    image: '/kolam-1.jpg',
  },
  
  // Festival Special
  {
    id: 7,
    title: 'Festive Peacock Kolam',
    price: 1350,
    category: 'Festival Special',
    image: '/kolam-2.jpg',
  },
  {
    id: 8,
    title: 'Diwali Lights Design',
    price: 1400,
    category: 'Festival Special',
    image: '/kolam-3.jpg',
  },
  {
    id: 9,
    title: 'Pongal Celebration',
    price: 1250,
    category: 'Festival Special',
    image: '/kolam-1.jpg',
  },
  
  // Simple Daily
  {
    id: 10,
    title: 'Morning Dot Pattern',
    price: 800,
    category: 'Simple Daily',
    image: '/kolam-3.jpg',
  },
  {
    id: 11,
    title: 'Daily Floral Design',
    price: 900,
    category: 'Simple Daily',
    image: '/kolam-2.jpg',
  },
  {
    id: 12,
    title: 'Minimalist Kolam',
    price: 750,
    category: 'Simple Daily',
    image: '/kolam-1.jpg',
  },
];

const CATEGORIES = ['All', 'Wedding Kolam', 'Creative Rangoli', 'Festival Special', 'Simple Daily'];
const ITEMS_PER_PAGE = 6;

export default function DesignGallery() {
  const { favorites, toggleFavorite } = useWishlist();
  const [activeCategory, setActiveCategory] = useState('All');
  const [displayedItems, setDisplayedItems] = useState(ITEMS_PER_PAGE);

  const filteredDesigns = activeCategory === 'All' 
    ? allDesigns 
    : allDesigns.filter(design => design.category === activeCategory);

  const visibleDesigns = filteredDesigns.slice(0, displayedItems);
  const hasMore = displayedItems < filteredDesigns.length;

  const handleLoadMore = () => {
    setDisplayedItems(prev => prev + ITEMS_PER_PAGE);
  };

  const handleBook = (designId: number) => {
    // Scroll to booking form
    const bookingElement = document.getElementById('booking');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="designs" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Explore Our Design Gallery
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our curated collection of traditional and contemporary Kolam designs
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setDisplayedItems(ITEMS_PER_PAGE); // Reset pagination
              }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 text-sm sm:text-base ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-foreground border border-border hover:border-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max mb-8">
          {visibleDesigns.map((design) => (
            <div
              key={design.id}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
            >
              {/* Image Container with Overlay */}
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
                  aria-label="Add to favorites"
                >
                  <Heart
                    className="w-5 h-5"
                    fill={favorites.includes(design.id) ? 'currentColor' : 'none'}
                    strokeWidth={favorites.includes(design.id) ? 0 : 2}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex-1">
                  {design.title}
                </h3>
                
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

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold rounded-lg transition-all duration-200"
            >
              Load More Designs
            </button>
          </div>
        )}

        {/* Empty State */}
        {visibleDesigns.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No designs found in this category. Try another!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
