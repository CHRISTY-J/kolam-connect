'use client';

export default function PricingTransparency() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            How Our Pricing Works
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-b md:border-b-0 md:border-r border-primary-foreground/30 pb-8 md:pb-0 md:pr-8">
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary-foreground/20 rounded-lg">
                  1
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">Design Booking Fee</h4>
                  <p className="text-primary-foreground/90">
                    Lock your preferred date and design. This fee secures your booking with our verified local artist.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary-foreground/20 rounded-lg">
                2
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2">Artist Work Charges</h4>
                <p className="text-primary-foreground/90">
                  Pay the remaining amount directly to the artist when the Kolam is created at your location. Complete transparency.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-primary-foreground/30 text-center">
            <p className="text-primary-foreground/90 max-w-xl mx-auto">
              We believe in fair practices. The design booking fee ensures artist commitment, while on-site payment ensures fair compensation based on complexity and time invested.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
