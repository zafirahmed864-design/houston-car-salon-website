/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { LUXURY_EASE, MOTION_TIMINGS } from './config/motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToBooking = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        {/* Subtle non-blocking entrance progress accent */}
        <motion.div
          initial={{ scaleX: 1, opacity: 1 }}
          animate={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: MOTION_TIMINGS.fadeIn, ease: LUXURY_EASE }}
          className="fixed top-0 inset-x-0 h-0.5 bg-[#FF6B00] origin-right z-[60] pointer-events-none"
          aria-hidden="true"
        />

        <Navbar onBookNowClick={() => scrollToBooking()} />

        <main>
          <HeroSection />
          <ServicesSection
            onSelectServiceForBooking={(title) => scrollToBooking(title)}
          />
          <BeforeAfterSection />
          <WhyChooseUsSection />
          <AboutSection />
          <ReviewsSection />
          <BookingSection preselectedService={preselectedService} />
          <LocationSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
