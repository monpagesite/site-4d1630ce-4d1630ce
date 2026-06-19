import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    alert('Thank you! We will call you within 2 hours to confirm your appointment.');
    setFormData({ name: '', phone: '', service: '', date: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <p className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 font-tamil">
            {siteContent.contact.overline}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.contact.heading}
          </h2>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 mt-12">
          {/* Contact Info - 2 columns */}
          <div className="lg:col-span-2 space-y-8" data-reveal>
            {/* Address */}
            <div className="bg-white rounded-3xl p-8 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-text mb-1">
                    {siteContent.contact.info.address.label}
                  </h3>
                  <p className="font-tamil text-sm text-text-muted mb-2">
                    {siteContent.contact.info.address.labelTamil}
                  </p>
                  <p className="font-tamil text-base text-text-muted leading-relaxed">
                    {siteContent.contact.info.address.line1}<br />
                    {siteContent.contact.info.address.line2}<br />
                    {siteContent.contact.info.address.line3}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-3xl p-8 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-text mb-1">
                    {siteContent.contact.info.phone.label}
                  </h3>
                  <p className="font-tamil text-sm text-text-muted mb-2">
                    {siteContent.contact.info.phone.labelTamil}
                  </p>
                  <a
                    href={`tel:${siteContent.contact.info.phone.primary}`}
                    className="font-body text-base text-primary hover:text-accent transition-colors block mb-1"
                  >
                    {siteContent.contact.info.phone.primary}
                  </a>
                  <p className="font-body text-sm text-text-muted">
                    Emergency: <a href={`tel:${siteContent.contact.info.phone.emergency}`} className="text-primary hover:text-accent transition-colors">{siteContent.contact.info.phone.emergency}</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-8 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-text mb-1">
                    {siteContent.contact.info.hours.label}
                  </h3>
                  <p className="font-tamil text-sm text-text-muted mb-2">
                    {siteContent.contact.info.hours.labelTamil}
                  </p>
                  <p className="font-body text-base text-text-muted leading-relaxed">
                    {siteContent.contact.info.hours.regular}<br />
                    {siteContent.contact.info.hours.sunday}<br />
                    <span className="text-primary font-semibold">{siteContent.contact.info.hours.emergency}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-3xl p-8 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-text mb-1">
                    {siteContent.contact.info.email.label}
                  </h3>
                  <p className="font-tamil text-sm text-text-muted mb-2">
                    {siteContent.contact.info.email.labelTamil}
                  </p>
                  <a
                    href={`mailto:${siteContent.contact.info.email.value}`}
                    className="font-body text-base text-primary hover:text-accent transition-colors"
                  >
                    {siteContent.contact.info.email.value}
                  </a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl p-4 border border-border overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-surface to-border rounded-2xl flex items-center justify-center">
                <MapPin className="w-16 h-16 text-primary/20" />
              </div>
              <p className="text-center text-sm text-text-muted mt-4">
                Map embed placeholder
              </p>
            </div>
          </div>

          {/* Appointment Form - 3 columns */}
          <div className="lg:col-span-3" data-reveal data-reveal-delay="200">
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-border">
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-text mb-2">
                {siteContent.contact.form.heading}
              </h3>
              <p className="font-tamil text-lg text-text-muted mb-8">
                {siteContent.contact.form.headingTamil}
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-body font-semibold text-text mb-2">
                    {siteContent.contact.form.fields.name.label} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={siteContent.contact.form.fields.name.placeholder}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block font-body font-semibold text-text mb-2">
                    {siteContent.contact.form.fields.phone.label} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={siteContent.contact.form.fields.phone.placeholder}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block font-body font-semibold text-text mb-2">
                    {siteContent.contact.form.fields.service.label} *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">{siteContent.contact.form.fields.service.placeholder}</option>
                    {siteContent.contact.form.fields.service.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="date" className="block font-body font-semibold text-text mb-2">
                    {siteContent.contact.form.fields.date.label} *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-body font-semibold text-text mb-2">
                    {siteContent.contact.form.fields.message.label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={siteContent.contact.form.fields.message.placeholder}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-accent text-white px-8 py-4 rounded-full font-semibold hover:scale-105 hover:bg-primary transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {siteContent.contact.form.submit}
                </button>

                {/* Note */}
                <p className="text-sm text-text-muted text-center">
                  {siteContent.contact.form.note}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
