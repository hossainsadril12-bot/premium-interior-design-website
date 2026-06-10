'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

const t = (delay = 0) => ({
  duration: 0.9,
  ease: [0.22, 1, 0.36, 1],
  delay,
});

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#1A1711]"
    >
      {/* Background Image with Cinematic Moody Overlay */}
      <motion.div 
        initial={{ scale: 1.05 }}
        animate={inView ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full select-none pointer-events-none"
      >
        <img
          src="/images/balcony_dining.png"
          alt="Luxury Balcony Dining Space Background"
          className="w-full h-full object-cover"
        />
      </motion.div>
      
      {/* Cinematic Lighting Overlays */}
      <div className="absolute inset-0 bg-[#1A1711]/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1711]/95 via-[#1A1711]/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1711] via-transparent to-[#1A1711] opacity-90 pointer-events-none" />

      {/* SVG grain texture */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]"
        aria-hidden="true"
      >
        <filter id="cta-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cta-noise)" />
      </svg>
      
      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[80px] py-28 sm:py-36 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          
          {/* Left Column: Heading and CTAs */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="lg:col-span-8 flex flex-col items-start text-left"
          >
            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              transition={t(0)}
              className="font-['Playfair_Display'] text-[#F8F5EF] text-[38px] sm:text-[56px] lg:text-[68px] xl:text-[76px] leading-[1.08] max-w-[760px] mb-8 sm:mb-10 drop-shadow-2xl [text-shadow:0_10px_30px_rgba(0,0,0,0.8)]"
            >
              Ready to Design a Space That Feels Truly Yours?
            </motion.h2>

            {/* Buttons Row */}
            <motion.div
              variants={fadeUp}
              transition={t(0.1)}
              className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              {/* Primary Consultation Button */}
              <button className="group inline-flex items-center justify-center bg-[#D6B56D] text-[#1A1711] px-6 sm:px-8 py-[15px] sm:py-[18px] text-[12px] tracking-[0.2em] uppercase font-semibold transition-all duration-500 hover:bg-[#F8F5EF] hover:shadow-[0_0_30px_rgba(214,181,109,0.25)] cursor-pointer">
                Book a Private Consultation
              </button>

              {/* Secondary Email Badge */}
              <div className="inline-flex items-center justify-center bg-[#1A1711]/40 border border-[#D6B56D]/30 backdrop-blur-md text-[#F8F5EF]/95 px-6 py-[15px] sm:py-[18px] text-[12px] tracking-[0.15em] font-medium font-sans shadow-2xl">
                hello@yourbrand.com
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Supporting Description (Bottom-Right Aligned) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-4 text-left flex flex-col items-start lg:items-end w-full lg:mb-2"
          >
            <p className="text-[#F8F5EF]/60 text-[14px] sm:text-[15px] leading-[1.8] max-w-[360px] lg:text-right">
              Let&apos;s create an interior that reflects your lifestyle, your taste, and your vision of luxury.
            </p>
          </motion.div>

        </div>
      </div>

      {/* Subtle horizontal gold rule — bottom */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        style={{ originX: 0.5 }}
        className="absolute bottom-0 left-[10%] right-[10%] h-px bg-[#D6B56D]/25"
      />
    </section>
  );
}

function DiamondIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="currentColor">
      <path d="M6 0L12 6L6 12L0 6Z" />
    </svg>
  );
}

function ArrowRight({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.75L21 12m0 0l-3.75 3.25M21 12H3" />
    </svg>
  );
}

function LocationIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}
