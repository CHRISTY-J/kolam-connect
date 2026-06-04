'use client';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export default function HeroSection({ onJoinClick }: HeroSectionProps) {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-pretty">
          Unlocking the Value of Hidden Talent
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          A platform where homemakers and girls turn their traditional Kolam skills into a sustainable income.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => {
              const galleryElement = document.getElementById('gallery');
              if (galleryElement) {
                galleryElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg hover:bg-opacity-90 transition font-semibold text-lg"
          >
            Book a Design
          </button>
          <button 
            onClick={onJoinClick}
            className="border-2 border-primary text-primary px-8 py-3.5 rounded-lg hover:bg-primary hover:text-primary-foreground transition font-semibold text-lg"
          >
            Join as an Artist
          </button>
        </div>

        {/* Decorative Element */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl"></div>
          <div className="relative h-64 sm:h-80 bg-secondary rounded-2xl flex items-center justify-center">
            <p className="text-muted-foreground text-center px-4">Beautiful Kolam designs await you</p>
          </div>
        </div>
      </div>
    </section>
  );
}
