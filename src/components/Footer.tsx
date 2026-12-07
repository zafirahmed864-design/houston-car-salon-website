import React from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-block rounded-lg">
              <span className="inline-flex items-center bg-white rounded-md px-2.5 py-1.5 shadow-sm">
                <img
                  src={MEDIA_ASSETS.logo}
                  alt="Houston Car Salon — Detail, Clean, Protect"
                  className="h-11 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
            </a>

            <p className="text-sm text-[#A5A5A5] leading-relaxed max-w-sm">
              Professional car washing, interior deep cleaning, upholstery shampooing, paint care,
              and complete automotive detailing in Houston, Texas.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF6B00] hover:bg-[#FF8533] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Booking</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#181818] border border-white/15 hover:border-[#FF6B00] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#FF6B00]" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold uppercase text-lg tracking-wide text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
              <li>
                <a href="#home" className="hover:text-[#FF6B00] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF6B00] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FF6B00] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF6B00] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#FF6B00] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF6B00] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold uppercase text-lg tracking-wide text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={buildWhatsAppUrl(svc.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF6B00] transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold uppercase text-lg tracking-wide text-white mb-4">
              Contact
            </h3>

            <div className="flex items-start gap-3 text-sm text-[#A5A5A5]">
              <MapPin className="w-4 h-4 text-[#FF6B00] shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {BUSINESS_INFO.addressLine1}
                <br />
                {BUSINESS_INFO.addressLine2}
              </address>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#FF6B00] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-mono tabular-nums text-white hover:text-[#FF6B00] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A5A5A5]">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
};
