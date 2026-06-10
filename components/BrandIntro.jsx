'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion } from 'framer-motion';

const PILLARS = [
  {
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
    title: 'Personalized design direction',
  },
  {
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=800&auto=format&fit=crop',
    title: 'Premium material selection',
  },
  {
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
    title: 'Functional space planning',
  },
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    title: 'Elegant styling and finishing',
  },
];

export default function BrandIntro() {
  const trackRef = useRef(null);

  return (
    <section className="bg-[#F8F5EF] py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px]">

        {/* Top row: label left, heading right */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-0 mb-16 md:mb-20 lg:mb-24">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:w-[30%] flex-shrink-0 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6A28] flex-shrink-0" />
              <span
                className="text-[#8A6A28] text-[11px] font-semibold tracking-[2.5px] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Our Philosophy
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="lg:w-[70%]"
          >
            <h2
              className="text-[#1A1711] font-serif font-semibold leading-[1.05] text-[clamp(34px,4.5vw,64px)] max-w-[680px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Every Space Should Tell a Personal Story
            </h2>
          </motion.div>
        </div>

        {/* Bottom row: text+CTA left, carousel right */}
        <div className="flex flex-col lg:flex-row lg:items-end gap-12 lg:gap-0">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:w-[30%] flex-shrink-0 flex flex-col gap-8 lg:pt-2"
          >
            <p
              className="text-[#1A1711]/60 leading-[1.75] text-[15px] max-w-[260px]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              We believe interior design is not only about furniture, color, or
              decoration. It is about creating an atmosphere that reflects who you are.
            </p>

            <Link
              href="/services"
              className="inline-flex items-center gap-3 self-start px-6 py-3.5 bg-[#1A1711] text-[#F8F5EF] text-[11px] font-semibold tracking-[1.8px] uppercase transition-all duration-300 hover:bg-[#D6B56D] hover:text-[#F8F5EF]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Explore Our Services
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
                <path d="M1 5H11M7 1L11 5L7 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Right — swipe carousel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:w-[70%]"
          >
            {/* Scrollable track */}
            <div
              ref={trackRef}
              className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {PILLARS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: 0.08 + i * 0.1, ease: 'easeOut' }}
                  className="snap-start shrink-0 w-[220px] sm:w-[260px] lg:w-[calc(25%-12px)] group relative overflow-hidden cursor-pointer aspect-[3/4]"
                >
                  {/* Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />

                  {/* Permanent subtle base gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1711]/40 via-transparent to-transparent" />

                  {/* Hover dark overlay */}
                  <div className="absolute inset-0 bg-[#1A1711]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

                  {/* Text reveal layer — sits on top, CSS group-hover driven */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none">
                    {/* Gold accent line */}
                    <div
                      className="h-[1px] bg-[#D6B56D] mb-4 transition-all duration-500 ease-out group-hover:w-8"
                      style={{ width: 0, transitionDelay: '80ms' }}
                    />
                    {/* Title in Inter (secondary font), big */}
                    <p
                      className="text-[#F8F5EF] font-semibold leading-[1.2] transition-all duration-500 ease-out opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 'clamp(18px, 1.6vw, 22px)',
                        transitionDelay: '60ms',
                      }}
                    >
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
