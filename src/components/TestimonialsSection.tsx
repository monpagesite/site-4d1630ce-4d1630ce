import React from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 font-tamil">
            {siteContent.testimonials.overline}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.testimonials.heading}
          </h2>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              data-reveal-delay={index * 100}
              className="bg-white rounded-3xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Testimonial Text */}
              <p className="font-body text-base text-text-muted leading-relaxed mb-6">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="pt-4 border-t border-border">
                <p className="font-heading font-semibold text-text mb-1">
                  {testimonial.author}
                </p>
                <p className="font-tamil text-sm text-text-muted mb-1">
                  {testimonial.authorTamil}
                </p>
                <p className="font-body text-sm text-text-muted">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
