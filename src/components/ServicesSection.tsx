import React from 'react';
import { Stethoscope, Baby, HeartPulse, Activity, Users, AlertCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Baby,
  HeartPulse,
  Activity,
  Users,
  AlertCircle,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 font-tamil">
            {siteContent.services.overline}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.services.heading}
          </h2>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={index}
                data-reveal
                data-reveal-delay={index * 100}
                className="bg-white rounded-3xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-surface to-border flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl font-bold text-text mb-2">
                  {service.title}
                </h3>

                {/* Tamil Title */}
                <p className="font-tamil text-base text-text-muted mb-3">
                  {service.titleTamil}
                </p>

                {/* Description */}
                <p className="font-body text-base text-text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
