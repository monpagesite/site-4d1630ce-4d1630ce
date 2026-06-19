import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col" onClick={(e) => handleNavClick(e, '#')}>
            <span className="font-tamil text-xl md:text-2xl font-semibold text-primary">
              {siteContent.header.logo}
            </span>
            <span className="font-heading text-xs text-text-muted hidden sm:block">
              {siteContent.header.logoEn}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {siteContent.header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-text hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.labelEn}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${siteContent.header.phone}`}
              className="flex items-center gap-2 text-text hover:text-primary transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">{siteContent.header.phone}</span>
            </a>
            <a
              href={siteContent.header.cta.href}
              onClick={(e) => handleNavClick(e, siteContent.header.cta.href)}
              className="bg-accent text-white px-6 py-3 rounded-full font-semibold hover:scale-105 hover:bg-primary transition-all duration-200 shadow-lg"
            >
              {siteContent.header.cta.label}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-text hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
            {siteContent.header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-text hover:text-primary transition-colors duration-200 font-medium py-2"
              >
                <span className="font-tamil text-sm text-text-muted mr-2">{item.label}</span>
                {item.labelEn}
              </a>
            ))}
            <div className="pt-4 border-t border-border flex flex-col gap-3">
              <a
                href={`tel:${siteContent.header.phone}`}
                className="flex items-center gap-2 text-text hover:text-primary transition-colors duration-200 font-semibold"
              >
                <Phone className="w-4 h-4" />
                {siteContent.header.phone}
              </a>
              <a
                href={siteContent.header.cta.href}
                onClick={(e) => handleNavClick(e, siteContent.header.cta.href)}
                className="bg-accent text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-primary transition-colors duration-200 shadow-lg"
              >
                {siteContent.header.cta.label}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
