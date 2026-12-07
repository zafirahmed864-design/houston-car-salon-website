import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { AmbientGlowLayer } from './AmbientGlowLayer';

export const LocationSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#121212] border-t border-white/10 overflow-hidden">
      <AmbientGlowLayer variant="section" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
              Location &amp; Contact
            </span>
          </div>
          <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            VISIT HOUSTON CAR SALON.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Business Information (2nd on mobile, 1st on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: MOTION_TIMINGS.sectionTransition, ease: LUXURY_EASE }}
            className="order-2 lg:order-1 lg:col-span-5 bg-[#181818] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-white">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-1 text-sm text-[#A5A5A5]">{BUSINESS_INFO.category}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#121212] border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#FF6B00]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                      Address
                    </div>
                    <address className="not-italic mt-1 text-sm sm:text-base text-white leading-relaxed">
                      {BUSINESS_INFO.addressLine1}
                      <br />
                      {BUSINESS_INFO.addressLine2}
                    </address>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#121212] border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#FF6B00]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                      Phone
                    </div>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block font-mono tabular-nums text-base font-semibold text-white hover:text-[#FF6B00] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Hours Placeholder */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#121212] border border-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#FF6B00]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                      Opening Hours
                    </div>
                    <p className="mt-1 text-sm text-[#A5A5A5] leading-relaxed">
                      {BUSINESS_INFO.hoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#121212] border border-white/15 hover:border-[#FF6B00] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#121212] border border-white/15 hover:border-[#FF6B00] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Exact Supplied Google Maps Embed (1st on mobile, 2nd on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{
              duration: MOTION_TIMINGS.sectionTransition,
              delay: 0.1,
              ease: LUXURY_EASE,
            }}
            className="order-1 lg:order-2 lg:col-span-7 rounded-2xl overflow-hidden border border-[#FF6B00]/35 bg-[#181818] shadow-2xl min-h-[320px] sm:min-h-[400px] lg:min-h-full"
          >
            <iframe
              src={BUSINESS_INFO.googleMapsEmbedSrc}
              title="Houston Car Salon location on Google Maps"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[460px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
