import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US, WhyChooseUsItem } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';
import { AmbientGlowLayer } from './AmbientGlowLayer';

function renderIcon(name: WhyChooseUsItem['iconName']) {
  switch (name) {
    case 'search':
      return <Search className="w-6 h-6 text-[#FF6B00]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6 text-[#FF6B00]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-[#FF6B00]" aria-hidden="true" />;
    case 'award':
      return <Award className="w-6 h-6 text-[#FF6B00]" aria-hidden="true" />;
  }
}

export const WhyChooseUsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-20 md:py-28 bg-[#121212] border-y border-white/10 overflow-hidden">
      <AmbientGlowLayer variant="section" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
          className="max-w-2xl mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            DETAILS MAKE THE DIFFERENCE.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: MOTION_TIMINGS.sectionTransition,
                delay: idx * 0.09,
                ease: LUXURY_EASE,
              }}
              className="group bg-[#181818] border border-white/10 hover:border-[#FF6B00]/50 rounded-2xl p-6 sm:p-7 flex flex-col transition-[transform,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-[#080808] border border-white/10 group-hover:border-[#FF6B00]/40 flex items-center justify-center mb-6 transition-colors duration-300">
                {renderIcon(item.iconName)}
              </div>

              <h3 className="font-display font-bold uppercase text-2xl tracking-tight text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm text-[#A5A5A5] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
