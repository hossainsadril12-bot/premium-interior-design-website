'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.75]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[600px] max-h-[960px] overflow-hidden bg-[#1A1711] flex flex-col"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-[115%] -top-[7.5%]"
      >
        {/* Placeholder image — swap with real interior photo */}
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#1A1711]/70 via-[#1A1711]/40 to-[#1A1711]/80"
      />

      {/* Left-side vertical gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1711]/80 via-[#1A1711]/30 to-transparent" />

      {/* Thin gold top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#D6B56D]/60 via-[#D6B56D]/20 to-transparent" />

      {/* Hero content — bottom-left anchored */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col justify-end h-full pb-14 md:pb-20 lg:pb-24 px-5 md:px-10 lg:px-[60px] max-w-[1440px] mx-auto w-full"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-5 md:mb-6"
        >
          <span className="block w-8 h-px bg-[#F8F5EF]/60" />
          <span
            className="text-[#F8F5EF]/70 text-[11px] font-semibold tracking-[2.5px] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Premium Interior Design Studio in Bangladesh
          </span>
        </motion.div>

        {/* Main heading — left aligned */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
          className="text-[#F8F5EF] font-serif font-semibold leading-[1.05] mb-6 md:mb-7
            text-[clamp(38px,6vw,80px)] max-w-[640px]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Designing Spaces That Feel{' '}
          <em className="not-italic text-[#F8F5EF]">Quietly Luxurious</em>
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
          className="text-[#F8F5EF]/75 font-sans leading-relaxed mb-8 md:mb-10
            text-[clamp(14px,1.6vw,16px)] max-w-[480px]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          We create refined interiors for homes, apartments, offices, and commercial
          spaces — shaped around your lifestyle, taste, and vision.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-start gap-7"
        >
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 bg-[#F8F5EF] text-[#1A1711] font-sans text-[12px] font-semibold tracking-[1.5px] uppercase hover:bg-[#D6B56D] hover:text-[#F8F5EF] transition-all duration-300 hover:-translate-y-0.5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Book a Consultation
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2.5 px-2 py-3.5 text-[#F8F5EF]/80 font-sans text-[12px] font-semibold tracking-[1.5px] uppercase border-b border-[#F8F5EF]/40 hover:text-[#F8F5EF] hover:border-[#F8F5EF] transition-all duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            View Our Projects
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M1 5H13M9 1L13 5L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom-left floating card — social proof */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2, ease: 'easeOut' }}
        className="absolute bottom-10 right-5 md:bottom-16 md:right-10 lg:right-[60px] z-10
          hidden md:flex items-center gap-3 bg-[#1A1A18]/90 backdrop-blur-sm border border-[#D6B56D]/20 px-4 py-3 max-w-[220px]"
      >
        <div className="w-8 h-8 bg-[#D6B56D]/15 border border-[#D6B56D]/30 flex items-center justify-center flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L10 6H15L11 9.5L12.5 14.5L8 11.5L3.5 14.5L5 9.5L1 6H6L8 1Z" fill="#D6B56D"/>
          </svg>
        </div>
        <div>
          <p className="text-[#F8F5EF] text-[11px] font-semibold leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
            Premium Design Studio
          </p>
          <p className="text-[#F8F5EF]/40 text-[10px] tracking-wide mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Dhaka, Bangladesh
          </p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-[#F8F5EF]/30 text-[9px] tracking-[3px] uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#D6B56D]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
