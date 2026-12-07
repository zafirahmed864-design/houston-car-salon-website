import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_ITEMS, ComparisonItem } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { ResilientImage } from './ResilientImage';

interface ComparisonCardProps {
  item: ComparisonItem;
  index: number;
  shouldReduceMotion: boolean | null;
}

const ComparisonCard: React.FC<ComparisonCardProps> = ({
  item,
  index,
  shouldReduceMotion,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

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
    <motion.article
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: MOTION_TIMINGS.imageReveal,
        delay: Math.min(index * 0.08, 0.24),
        ease: LUXURY_EASE,
      }}
      className="bg-[#181818] border border-white/10 hover:border-[#FF6B00]/40 rounded-2xl p-3 sm:p-4 flex flex-col transition-colors duration-300"
    >
      {/* Interactive Comparison Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full rounded-xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#121212]"
      >
        {/* After Image (Base Layer) */}
        <ResilientImage
          src={item.afterImage}
          alt={item.afterTitle}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Before Image (Clipped Overlay Layer) */}
        <div
          className={`absolute inset-0 overflow-hidden pointer-events-none ${
            isDragging ? '' : 'transition-[clip-path] duration-200 ease-out'
          }`}
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <ResilientImage
            src={item.beforeImage}
            alt={item.beforeTitle}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Clear BEFORE and AFTER Labels */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 bg-[#080808]/90 backdrop-blur-sm border border-white/20 px-3 py-1 rounded text-[11px] font-bold uppercase tracking-widest text-white shadow">
          BEFORE
        </div>
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 bg-[#FF6B00] px-3 py-1 rounded text-[11px] font-bold uppercase tracking-widest text-white shadow">
          AFTER
        </div>

        {/* Vertical Divider & Draggable Handle */}
        <div
          className={`pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#FF6B00] shadow-[0_0_14px_rgba(255,107,0,0.75)] ${
            isDragging ? '' : 'transition-[left] duration-200 ease-out'
          }`}
          style={{ left: `${sliderPosition}%` }}
        >
          <div
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FF6B00] border-2 border-white text-white flex items-center justify-center shadow-xl transition-transform duration-200 ${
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
          aria-label={`Before and after comparison slider for ${item.title}`}
          className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-3 focus:z-30"
        />
      </div>

      {/* Card Footer Info */}
      <div className="px-2 pt-4 pb-2 flex flex-col flex-1 justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display font-bold uppercase text-2xl tracking-tight text-white">
              {item.title}
            </h3>
            <span className="font-mono tabular-nums text-[11px] uppercase tracking-wider text-[#A5A5A5] shrink-0">
              Drag to Compare
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#A5A5A5] leading-relaxed">
            {item.description}
          </p>
        </div>

        <p className="pt-2 border-t border-white/10 text-[11px] text-[#A5A5A5]/80">
          Illustrative example imagery · Not real customer results
        </p>
      </div>
    </motion.article>
  );
};

export const BeforeAfterSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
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
            Drag the slider on any service below to compare before and after detailing stages.
            Shown with illustrative example imagery until verified customer photos are provided.
          </p>
        </motion.div>

        {/* All Four Before & After Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <ComparisonCard
              key={item.id}
              item={item}
              index={idx}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
