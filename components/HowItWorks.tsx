'use client';

import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Select a Design',
    description: 'Browse through our curated collection of traditional and contemporary Kolam designs that match your occasion and preferences.',
  },
  {
    number: 2,
    title: 'We Assign a Verified Artist',
    description: 'Our platform connects you with a verified local homemaker artist in your area who specializes in your chosen design style.',
  },
  {
    number: 3,
    title: 'Get Beautiful Kolam',
    description: 'Our artist creates a stunning Kolam at your doorstep. Experience the art, support local talent, and celebrate tradition.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Simple, transparent, and designed for your convenience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
              )}

              {/* Card */}
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition">
                {/* Step Number */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg hover:bg-opacity-90 transition font-semibold text-lg">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );
}
