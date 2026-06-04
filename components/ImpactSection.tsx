'use client';

export default function ImpactSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="mb-4">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-semibold text-sm rounded-full">
            Our Mission
          </span>
        </div>

        <blockquote className="text-3xl sm:text-5xl font-bold text-foreground mb-8 leading-tight text-balance">
          "We don&apos;t create jobs; we unlock the skills that already exist."
        </blockquote>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
          Kolam Connect believes in honoring the centuries-old tradition of Kolam art while empowering the talented women and girls who create them. We bridge the gap between artisans and customers, ensuring fair value for their craft.
        </p>
      </div>
    </section>
  );
}
