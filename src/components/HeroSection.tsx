import React from 'react';
import { Phone, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-background overflow-hidden">
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - 60% */}
          <div className="lg:col-span-3" data-reveal>
            {/* Badge */}
            <span className="inline-block bg-surface text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 font-tamil">
              {siteContent.hero.badge}
            </span>

            {/* Tamil Headline */}
            <h1 className="font-tamil text-4xl sm:text-5xl md:text-6xl font-bold text-text leading-tight mb-4">
              {siteContent.hero.headlineTamil}
            </h1>

            {/* English Headline */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight mb-6">
              {siteContent.hero.headlineEnglish}
            </h2>

            {/* Subtext */}
            <p className="font-body text-lg md:text-xl text-text-muted leading-relaxed max-w-xl mb-8 font-tamil">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={siteContent.hero.primaryCta.href}
                onClick={(e) => handleCTAClick(e, siteContent.hero.primaryCta.href)}
                className="bg-accent text-white px-8 py-4 rounded-full font-semibold hover:scale-105 hover:bg-primary transition-all duration-200 shadow-lg text-center"
              >
                {siteContent.hero.primaryCta.label}
              </a>
              <a
                href={siteContent.hero.secondaryCta.href}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-surface transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {siteContent.hero.secondaryCta.label}
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-4 text-sm text-text-muted">
              {siteContent.hero.trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{indicator}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - 40% */}
          <div className="lg:col-span-2" data-reveal data-reveal-delay="200">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-3xl bg-gradient-to-br from-surface to-border flex items-center justify-center overflow-hidden shadow-2xl">
              {/* Placeholder - to be replaced with actual image */}
              <Heart className="w-32 h-32 text-primary opacity-20" strokeWidth={1} />
              
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
              <div className="absolute bottom-8 left-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
