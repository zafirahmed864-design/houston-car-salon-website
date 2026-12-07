import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, MessageCircle, Star } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';
import { LUXURY_EASE, MOTION_TIMINGS } from '../config/motion';
import { AmbientGlowLayer } from './AmbientGlowLayer';

const HERO_LINE_1 = ['YOUR', 'CAR', 'DESERVES'];
const HERO_LINE_2 = ['THE', 'PERFECT', 'DETAIL.'];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#080808] pt-20 pb-16"
    >
      {/* Background Studio Detailing Layer */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxY, opacity: scrimOpacity }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src={MEDIA_ASSETS.heroPosterSrc}
          alt="Luxury black sports coupe inside Houston Car Salon detailing studio"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.04, opacity: 0.9 }}
          animate={shouldReduceMotion ? { scale: 1.02, opacity: 1 } : { scale: 1.02, opacity: 1 }}
          transition={{ duration: MOTION_TIMINGS.imageReveal, ease: LUXURY_EASE }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured multi-stop dark scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/58 to-[#080808]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/55 to-transparent"
          aria-hidden="true"
        />

        {/* Subtle Orange Ambient Lighting & Cinematic Sweep */}
        <AmbientGlowLayer variant="hero" />
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-3xl">
          {/* Animated Orange Accent Line + Location Marker */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_TIMINGS.fadeIn, ease: LUXURY_EASE }}
            className="flex items-center gap-4 mb-6"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE, delay: 0.1 }}
              className="origin-left inline-block w-12 h-0.5 bg-[#FF6B00]"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#A5A5A5]">
              Houston, Texas · 1340 N Shepherd Dr
            </span>
          </motion.div>

          {/* Word-by-Word Luxury Headline Reveal */}
          <h1
            className="font-display font-extrabold uppercase tracking-tight text-white leading-[0.95]"
            style={{ fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)' }}
          >
            <span className="flex flex-wrap gap-x-[0.26em]">
              {HERO_LINE_1.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: MOTION_TIMINGS.textReveal,
                      delay: 0.12 + idx * 0.08,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>

            <span className="flex flex-wrap gap-x-[0.26em] text-[#FF6B00] mt-1">
              {HERO_LINE_2.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: MOTION_TIMINGS.textReveal,
                      delay: 0.36 + idx * 0.08,
                      ease: LUXURY_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_TIMINGS.fadeIn,
              ease: LUXURY_EASE,
              delay: 0.52,
            }}
            className="mt-6 text-lg sm:text-xl text-white/85 max-w-xl leading-relaxed"
          >
            Premium car care. Professional detailing. A finish that speaks for itself.
          </motion.p>

          {/* CTAs with Smooth Orange Hover Transitions */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_TIMINGS.fadeIn,
              ease: LUXURY_EASE,
              delay: 0.64,
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold text-sm sm:text-base tracking-wider uppercase rounded-lg transition-all duration-300 ease-out hover:-translate-y-0.5 shadow-lg shadow-[#FF6B00]/25 hover:shadow-xl hover:shadow-[#FF6B00]/35 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              <MessageCircle
                className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Book Your Appointment</span>
            </a>

            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#121212]/80 hover:bg-[#181818] text-white border border-white/20 hover:border-[#FF6B00] font-semibold text-sm sm:text-base tracking-wider uppercase rounded-lg transition-all duration-300 ease-out hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                className="w-4 h-4 text-[#FF6B00] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Clean Unboxed Google Rating & Reviews Proof */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_TIMINGS.fadeIn,
              ease: LUXURY_EASE,
              delay: 0.76,
            }}
            className="mt-10 pt-8 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#FF6B00]" aria-hidden="true">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#FF6B00]" />
                ))}
              </div>
              <span className="font-mono tabular-nums font-semibold text-white">
                {BUSINESS_INFO.googleRating} ★ GOOGLE RATING
              </span>
            </div>

            <span className="text-white/30" aria-hidden="true">
              /
            </span>

            <a
              href="#reviews"
              className="font-mono tabular-nums text-[#A5A5A5] hover:text-white transition-colors duration-300"
            >
              {BUSINESS_INFO.googleReviewCount} CUSTOMER REVIEWS
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95, duration: MOTION_TIMINGS.fadeIn, ease: LUXURY_EASE }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[#A5A5A5] hover:text-[#FF6B00] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] rounded p-1"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
};
