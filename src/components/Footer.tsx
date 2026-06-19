import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-text text-background py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Column */}
          <div className="lg:col-span-1">
            <h3 className="font-tamil text-2xl font-bold text-background mb-2">
              {siteContent.footer.address.line1}
            </h3>
            <p className="font-heading text-lg text-background/80 mb-4">
              Kaveri Hospital
            </p>
            <p className="font-tamil text-base text-background/70 leading-relaxed mb-4">
              {siteContent.footer.tagline}
            </p>
            <p className="font-body text-sm text-background/70 leading-relaxed">
              {siteContent.footer.taglineEn}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-background mb-4">
              {siteContent.footer.quickLinks.heading}
            </h4>
            <p className="font-tamil text-sm text-background/70 mb-4">
              {siteContent.footer.quickLinks.headingTamil}
            </p>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-body text-background/80 hover:text-background transition-colors duration-200 flex items-center gap-2"
                  >
                    <span>→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-bold text-background mb-4">
              {siteContent.footer.contact.heading}
            </h4>
            <p className="font-tamil text-sm text-background/70 mb-4">
              {siteContent.footer.contact.headingTamil}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.phone}`}
                  className="font-body text-background/80 hover:text-background transition-colors duration-200 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  {siteContent.footer.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.emergency}`}
                  className="font-body text-background/80 hover:text-background transition-colors duration-200 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  {siteContent.footer.contact.emergency}
                  <span className="text-xs">(Emergency)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.contact.email}`}
                  className="font-body text-background/80 hover:text-background transition-colors duration-200 flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  {siteContent.footer.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-bold text-background mb-4">
              {siteContent.footer.hours.heading}
            </h4>
            <p className="font-tamil text-sm text-background/70 mb-4">
              {siteContent.footer.hours.headingTamil}
            </p>
            <ul className="space-y-3">
              <li className="font-body text-background/80 flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{siteContent.footer.hours.regular}</span>
              </li>
              <li className="font-body text-background/80 flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{siteContent.footer.hours.sunday}</span>
              </li>
              <li className="font-body text-background flex items-start gap-2 font-semibold">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{siteContent.footer.hours.emergency}</span>
              </li>
            </ul>

            {/* Address */}
            <div className="mt-6 pt-6 border-t border-background/20">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-background/80" />
                <p className="font-body text-sm text-background/80 leading-relaxed">
                  {siteContent.footer.address.line2}<br />
                  {siteContent.footer.address.line3}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-background/70 text-center md:text-left">
              {siteContent.footer.copyright}
            </p>
            <p className="font-tamil text-sm text-background/70 text-center md:text-right">
              {siteContent.footer.pride}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
