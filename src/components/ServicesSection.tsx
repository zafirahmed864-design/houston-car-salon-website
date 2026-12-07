import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SERVICES, ServiceItem, buildWhatsAppUrl } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="py-20 md:py-28 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
                Detailing Services
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              EXPERT CARE. EXCEPTIONAL RESULTS.
            </h2>
          </div>

          <p className="text-[#A5A5A5] max-w-md text-sm sm:text-base leading-relaxed">
            Every vehicle receives focused hand care—from gentle snow foam washes and upholstery
            shampooing to precision paint cleaning and complete packages.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: MOTION_TIMINGS.sectionTransition,
                delay: Math.min(index * 0.08, 0.32),
                ease: LUXURY_EASE,
              }}
              className="group bg-[#181818] border border-white/10 hover:border-[#FF6B00]/50 rounded-2xl overflow-hidden flex flex-col transition-[transform,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
            >
              {/* Service Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#121212]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/20"
                  aria-hidden="true"
                />
                <span className="absolute top-4 left-4 font-mono tabular-nums text-xs font-semibold tracking-widest text-white/90 bg-[#080808]/75 backdrop-blur-sm px-2.5 py-1 rounded">
                  {service.number}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display font-bold uppercase text-2xl tracking-tight text-white group-hover:text-[#FF6B00] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-[#A5A5A5] leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                {/* Actions */}
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] rounded"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FF6B00] hover:bg-[#FF8533] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Learn More Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 14 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#121212] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 bg-[#181818]">
                <ResilientImage
                  src={selectedService.image}
                  alt={selectedService.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#080808]/80 border border-white/15 text-white hover:text-[#FF6B00] hover:border-[#FF6B00] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="text-xs font-mono uppercase tracking-widest text-[#FF6B00] mb-1">
                  Service {selectedService.number}
                </div>
                <h3
                  id="service-modal-title"
                  className="font-display font-bold uppercase text-3xl text-white tracking-tight"
                >
                  {selectedService.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
                  {selectedService.fullDescription}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {selectedService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                      <CheckCircle2
                        className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs text-[#A5A5A5]">
                  Service recommendations and quotes are tailored to your vehicle&apos;s size and
                  condition upon inquiry.
                </p>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceForBooking(title);
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#181818] border border-white/15 hover:border-[#FF6B00] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Use Booking Form
                  </button>

                  <a
                    href={buildWhatsAppUrl(selectedService.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-white text-sm font-semibold uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
