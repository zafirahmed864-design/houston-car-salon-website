import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_TIMINGS } from '../config/motion';

interface AmbientGlowLayerProps {
  variant?: 'hero' | 'section';
}

export const AmbientGlowLayer: React.FC<AmbientGlowLayerProps> = ({ variant = 'section' }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 right-[-10%] w-[34rem] h-[34rem] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle, rgba(255,107,0,0.28) 0%, rgba(255,107,0,0.06) 45%, transparent 70%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Primary Slow Radial Orange Ambient Glow */}
      <motion.div
        animate={{
          x: variant === 'hero' ? ['-4%', '6%', '-4%'] : ['-3%', '4%', '-3%'],
          y: variant === 'hero' ? ['0%', '6%', '0%'] : ['0%', '-5%', '0%'],
          opacity: variant === 'hero' ? [0.28, 0.44, 0.28] : [0.14, 0.24, 0.14],
        }}
        transition={{
          duration: MOTION_TIMINGS.ambientGlow,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 right-[-8%] w-[36rem] sm:w-[48rem] h-[36rem] sm:h-[48rem] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,0,0.28) 0%, rgba(255,107,0,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Secondary Deep Warm Edge Glow */}
      <motion.div
        animate={{
          x: ['3%', '-4%', '3%'],
          y: ['4%', '-3%', '4%'],
          opacity: variant === 'hero' ? [0.16, 0.28, 0.16] : [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: MOTION_TIMINGS.lightSweep,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-40 left-[-10%] w-[30rem] sm:w-[42rem] h-[30rem] sm:h-[42rem] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,133,51,0.22) 0%, rgba(255,107,0,0.05) 48%, transparent 74%)',
        }}
      />

      {/* Subtle Cinematic Light Sweep */}
      {variant === 'hero' && (
        <motion.div
          animate={{
            x: ['-35%', '120%'],
            opacity: [0, 0.16, 0],
          }}
          transition={{
            duration: MOTION_TIMINGS.lightSweep,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-y-0 w-1/2 -skew-x-12 will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,107,0,0.12) 50%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
};
