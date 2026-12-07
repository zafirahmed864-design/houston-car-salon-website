import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_ITEMS } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { ResilientImage } from './ResilientImage';

export const BeforeAfterSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const currentItem = BEFORE_AFTER_ITEMS[activeIndex];

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rawPercent = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(4, Math.min(96, rawPercent));
      setSliderPosition(clamped);
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
                Before &amp; After Gallery
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              FROM ORDINARY TO EXTRAORDINARY.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
            Drag the comparison handle to inspect exterior detailing, paint polishing, upholstery
            shampooing, and cabin restoration results.
          </p>
        </motion.div>

        {/* Interactive Category Switcher */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.fadeIn, ease: LUXURY_EASE }}
          role="tablist"
          aria-label="Comparison categories"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {BEFORE_AFTER_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ease-out whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                  isActive
                    ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20'
                    : 'bg-[#181818] text-[#A5A5A5] border border-white/10 hover:text-white hover:border-[#FF6B00]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </motion.div>

        {/* Interactive Before / After Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.imageReveal, ease: LUXURY_EASE }}
          className="bg-[#181818] border border-white/10 rounded-2xl p-3 sm:p-4"
        >
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#121212]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="absolute inset-0"
              >
                {/* After Image (Base Layer) */}
                <ResilientImage
                  src={currentItem.afterImage}
                  alt={currentItem.afterTitle}
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Before Image (Clipped Overlay Layer) */}
                <div
                  className={`absolute inset-0 overflow-hidden pointer-events-none ${
                    isDragging ? '' : 'transition-[clip-path] duration-200 ease-out'
                  }`}
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <ResilientImage
                    src={currentItem.beforeImage}
                    alt={currentItem.beforeTitle}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Corner Labels */}
            <div className="pointer-events-none absolute top-4 left-4 z-10 bg-[#080808]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider text-white">
              Before
            </div>
            <div className="pointer-events-none absolute top-4 right-4 z-10 bg-[#FF6B00] px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider text-white">
              After
            </div>

            {/* Vertical Divider & Handle */}
            <div
              className={`pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#FF6B00] shadow-[0_0_14px_rgba(255,107,0,0.7)] ${
                isDragging ? '' : 'transition-[left] duration-200 ease-out'
              }`}
              style={{ left: `${sliderPosition}%` }}
            >
              <div
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FF6B00] border-2 border-white text-white flex items-center justify-center shadow-xl transition-transform duration-200 ${
                  isDragging ? 'scale-110' : 'scale-100'
                }`}
              >
                <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            {/* Accessible Keyboard Range Control */}
            <input
              type="range"
              min={4}
              max={96}
              value={Math.round(sliderPosition)}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              aria-label={`Before and after comparison slider for ${currentItem.label}`}
              className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4 focus:z-30"
            />
          </div>

          <div className="mt-4 px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-white">{currentItem.caption}</p>
            </div>
            <p className="text-xs text-[#A5A5A5] shrink-0">
              Demonstration imagery · Actual client photos pending owner upload
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
