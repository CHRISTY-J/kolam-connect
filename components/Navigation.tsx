'use client';

import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

interface NavigationProps {
  onJoinClick: () => void;
  onWishlistClick: () => void;
}

export default function Navigation({ onJoinClick, onWishlistClick }: NavigationProps) {
  const { favorites } = useWishlist();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">K</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Kolam Connect</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#designs" className="text-foreground hover:text-primary transition">Browse Designs</a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition">How it Works</a>
            <a href="#for-artists" className="text-foreground hover:text-primary transition">For Artists</a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={onWishlistClick}
              className="relative p-2 hover:bg-secondary rounded-lg transition"
              aria-label="View wishlist"
            >
              <Heart className="w-6 h-6 text-foreground" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
            <button 
              onClick={onJoinClick}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition font-medium"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 border-t border-border">
            <a href="#designs" className="block py-2 text-foreground hover:text-primary">Browse Designs</a>
            <a href="#how-it-works" className="block py-2 text-foreground hover:text-primary">How it Works</a>
            <a href="#for-artists" className="block py-2 text-foreground hover:text-primary">For Artists</a>
            <button 
              onClick={() => {
                onWishlistClick();
                setIsOpen(false);
              }}
              className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 px-4 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition"
            >
              <Heart className="w-4 h-4" />
              Wishlist {favorites.length > 0 && `(${favorites.length})`}
            </button>
            <button 
              onClick={onJoinClick}
              className="w-full mt-3 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium"
            >
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
