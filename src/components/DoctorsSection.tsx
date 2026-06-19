import React from 'react';
import { siteContent } from '../lib/siteContent';

export default function DoctorsSection() {
  return (
    <section id="doctors" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 font-tamil">
            {siteContent.doctors.overline}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.doctors.heading}
          </h2>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.doctors.subtext}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
          {siteContent.doctors.profiles.map((doctor, index) => (
            <div
              key={index}
              data-reveal
              data-reveal-delay={index * 100}
              className="bg-white rounded-3xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Doctor Image */}
              <div className="aspect-square overflow-hidden bg-gradient-to-br from-surface to-border">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-text mb-1">
                  {doctor.name}
                </h3>
                <p className="font-tamil text-sm text-text-muted mb-3">
                  {doctor.nameTamil}
                </p>
                
                <p className="font-body text-sm font-semibold text-primary mb-1">
                  {doctor.specialty}
                </p>
                <p className="font-tamil text-xs text-text-muted mb-3">
                  {doctor.specialtyTamil}
                </p>

                <p className="font-body text-xs text-text-muted mb-2">
                  {doctor.credentials}
                </p>
                <p className="font-body text-xs text-secondary font-semibold mb-3">
                  {doctor.experience}
                </p>

                <p className="font-body text-sm text-text-muted leading-relaxed">
                  {doctor.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
