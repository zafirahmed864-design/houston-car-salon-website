import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { ResilientImage } from './ResilientImage';

const CARE_STANDARDS = [
  'Hand-washed exterior panels with attention to wheels, trim, and glass',
  'Deep interior cleaning and upholstery shampooing for seats, carpets, and headliners',
  'Focused paint cleaning and polishing tailored to daily drivers and enthusiast vehicles',
  'Direct communication via phone or WhatsApp before and during your appointment',
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section ref={sectionRef} id="about" className="py-20 md:py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: MOTION_TIMINGS.imageReveal, ease: LUXURY_EASE }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#181818] border border-white/10 min-h-[340px] lg:min-h-[480px]"
          >
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageParallaxY }}
              className="w-full h-[108%] -mt-[4%] will-change-transform"
            >
              <ResilientImage
                src={MEDIA_ASSETS.aboutImageSrc}
                alt="Houston Car Salon technician performing precision interior upholstery extraction"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                Houston Car Salon · North Shepherd Dr
              </span>
              <span className="text-xs text-[#FF6B00] font-semibold uppercase tracking-wider">
                Detail · Clean · Protect
              </span>
            </div>
          </motion.div>

          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{
              duration: MOTION_TIMINGS.textReveal,
              delay: 0.1,
              ease: LUXURY_EASE,
            }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
                About Us
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              WE CARE ABOUT EVERY DETAIL.
            </h2>

            <p className="mt-5 text-base text-white/85 leading-relaxed">
              Houston Car Salon serves drivers across Houston, Texas with dedicated car washing,
              interior deep cleaning, upholstery shampooing, paint care, and comprehensive vehicle
              detailing.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
              Located on North Shepherd Drive in Houston, our work centers on thorough preparation,
              careful surface treatment, and visible craftsmanship—whether your vehicle needs a
              crisp exterior wash, fresh shampooed seats and headliner, or dedicated paint cleaning.
            </p>

            <ul className="mt-7 space-y-3">
              {CARE_STANDARDS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-white/90">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#FF6B00]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF6B00] hover:bg-[#FF8533] text-white text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message Us on WhatsApp</span>
              </a>

              <a
                href="#booking"
                className="inline-flex items-center px-6 py-3.5 bg-[#181818] hover:bg-[#222222] text-white border border-white/15 hover:border-[#FF6B00] text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Request Appointment
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
