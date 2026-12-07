import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { AmbientGlowLayer } from './AmbientGlowLayer';

export const ReviewsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="relative py-20 md:py-28 bg-[#121212] border-y border-white/10 overflow-hidden">
      <AmbientGlowLayer variant="section" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
                Customer Feedback
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              WHAT OUR CUSTOMERS SAY.
            </h2>
          </div>

          {/* Rating Block */}
          <div className="bg-[#181818] border border-white/10 rounded-2xl px-6 py-5 flex flex-wrap items-center gap-6">
            <div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white">
                {BUSINESS_INFO.googleRating} / 5{' '}
                <span className="text-base font-semibold text-[#FF6B00]">GOOGLE RATING</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <div className="flex items-center gap-1" aria-label="4.7 out of 5 stars">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#FF6B00] text-[#FF6B00]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono tabular-nums text-xs uppercase tracking-wider text-[#A5A5A5]">
                  {BUSINESS_INFO.googleReviewCount} CUSTOMER REVIEWS
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Supplied Customer Review Excerpts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GOOGLE_REVIEWS.map((review, index) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: MOTION_TIMINGS.sectionTransition,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
              className="bg-[#181818] border border-white/10 hover:border-[#FF6B00]/40 rounded-2xl p-7 flex flex-col justify-between transition-[transform,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Quote className="w-7 h-7 text-[#FF6B00]/80" aria-hidden="true" />
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                    ))}
                  </div>
                </div>

                <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-white/10 text-xs uppercase tracking-wider text-[#A5A5A5]">
                Google Review Excerpt
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* View Google Reviews CTA */}
        <div className="mt-10 flex justify-center sm:justify-start">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#181818] hover:bg-[#222222] border border-white/15 hover:border-[#FF6B00] text-white text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Google Reviews</span>
            <ExternalLink className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
