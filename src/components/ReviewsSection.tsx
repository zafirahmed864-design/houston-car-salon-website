import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { AmbientGlowLayer } from './AmbientGlowLayer';

// Duplicate the 3 verified reviews into two identical halves (6 cards per half)
// so the seamless loop fills ultrawide screens with zero gaps or jumps.
const MARQUEE_HALF = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];
const MARQUEE_ITEMS = [...MARQUEE_HALF, ...MARQUEE_HALF];

export const ReviewsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef<number | null>(null);
  const halfWidthRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isFocusedRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || shouldReduceMotion) return;

    const measure = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) {
        halfWidthRef.current = half;
        if (offsetRef.current === null) {
          offsetRef.current = -half;
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 34; // Slow, comfortable left-to-right pace

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const half = halfWidthRef.current;
      if (half > 0) {
        if (offsetRef.current === null) {
          offsetRef.current = -half;
        }

        if (!isHoveredRef.current && !isFocusedRef.current && !isDraggingRef.current) {
          let next = offsetRef.current + speedPxPerSec * dt;
          if (next >= 0) {
            next -= half;
          }
          offsetRef.current = next;
          track.style.transform = `translate3d(${next}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  const wrapOffset = (value: number, half: number) => {
    if (half <= 0) return 0;
    let wrapped = value % half;
    if (wrapped >= 0) wrapped -= half;
    if (wrapped < -half) wrapped += half;
    return wrapped;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current ?? -halfWidthRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || shouldReduceMotion) return;
    const track = trackRef.current;
    const half = halfWidthRef.current;
    if (!track || half <= 0) return;

    const deltaX = e.clientX - dragStartXRef.current;
    const next = wrapOffset(dragStartOffsetRef.current + deltaX, half);
    offsetRef.current = next;
    track.style.transform = `translate3d(${next}px, 0, 0)`;
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="reviews"
      className="relative py-20 md:py-28 bg-[#121212] border-y border-white/10 overflow-hidden"
    >
      <AmbientGlowLayer variant="section" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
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
      </div>

      {/* Continuous Left-to-Right Seamless Infinite Slider */}
      <div
        className="relative z-10 w-full overflow-hidden"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onFocus={() => {
          isFocusedRef.current = true;
        }}
        onBlur={() => {
          isFocusedRef.current = false;
        }}
      >
        {/* Subtle Edge Fade Masks */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 md:w-28 z-20 bg-gradient-to-r from-[#121212] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 md:w-28 z-20 bg-gradient-to-l from-[#121212] to-transparent"
          aria-hidden="true"
        />

        {shouldReduceMotion ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#181818] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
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
                <footer className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {review.reviewerName}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A5A5A5]">
                      Google Review
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-xs uppercase tracking-wider text-[#FF6B00]">
                    {BUSINESS_INFO.googleRating} / 5
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            role="region"
            aria-label="Customer reviews horizontal slider"
            className="cursor-grab active:cursor-grabbing touch-pan-y select-none py-2"
          >
            <div ref={trackRef} className="flex w-max will-change-transform">
              {MARQUEE_ITEMS.map((review, index) => (
                <div
                  key={`${review.id}-${index}`}
                  aria-hidden={index >= MARQUEE_HALF.length}
                  className="shrink-0 w-[84vw] sm:w-[370px] lg:w-[410px] pr-5 sm:pr-6"
                >
                  <blockquote className="h-full bg-[#181818] border border-white/10 hover:border-[#FF6B00]/45 rounded-2xl p-7 flex flex-col justify-between transition-colors duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <Quote className="w-7 h-7 text-[#FF6B00]/80" aria-hidden="true" />
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <footer className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {review.reviewerName}
                        </div>
                        <div className="text-[11px] uppercase tracking-wider text-[#A5A5A5]">
                          Google Review
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-xs uppercase tracking-wider text-[#FF6B00]">
                        {BUSINESS_INFO.googleRating} / 5
                      </span>
                    </footer>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* View Google Reviews CTA */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center sm:justify-start gap-2 px-6 py-3.5 bg-[#181818] hover:bg-[#222222] border border-white/15 hover:border-[#FF6B00] text-white text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>View Google Reviews</span>
          <ExternalLink className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
        </a>

        <span className="text-xs text-[#A5A5A5]">
          Hover or swipe to pause and browse customer reviews
        </span>
      </div>
    </section>
  );
};
