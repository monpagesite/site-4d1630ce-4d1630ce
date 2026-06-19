import React from 'react';
import { Award, Heart, MapPin, Users, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Heart,
  MapPin,
  Users,
};

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 font-tamil">
            {siteContent.whyChoose.overline}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.whyChoose.heading}
          </h2>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.whyChoose.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {siteContent.whyChoose.features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={index}
                data-reveal
                data-reveal-delay={index * 100}
                className="bg-white rounded-3xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-tamil text-sm text-text-muted mb-3">
                      {feature.titleTamil}
                    </p>
                    <p className="font-body text-base text-text-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-white rounded-3xl p-8 md:p-12 border border-border"
          data-reveal
        >
          {siteContent.whyChoose.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="font-body text-base text-text mb-1">
                {stat.label}
              </div>
              <div className="font-tamil text-sm text-text-muted">
                {stat.labelTamil}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
