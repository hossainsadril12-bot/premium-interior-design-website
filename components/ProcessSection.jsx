'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your lifestyle, taste, space requirements, budget, and design expectations.',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    number: '02',
    title: 'Concept',
    description: 'We create moodboards, layout ideas, material direction, and design concepts based on your vision.',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1000&auto=format&fit=crop',
  },
  {
    number: '03',
    title: 'Design',
    description: 'We develop the complete interior plan with furniture, lighting, color, texture, and styling direction.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    number: '04',
    title: 'Execute',
    description: 'We guide the implementation process with attention to quality, detail, and finishing.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop',
  },
  {
    number: '05',
    title: 'Reveal',
    description: 'Your space is completed, styled, and prepared for a refined living experience.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-[#F8F5EF] py-20 md:py-28 lg:pt-[100px] lg:pb-[180px]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px] w-full">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#8A6A28] flex-shrink-0" />
            <span
              className="text-[#8A6A28] text-[11px] font-semibold tracking-[2px] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our Process
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="text-[#1A1711] font-serif font-semibold leading-[1.05] text-[clamp(34px,4.5vw,64px)] max-w-[680px] mt-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            A Clear Journey from Vision to Finished Space
          </motion.h2>
        </div>

        {/* Content Layout */}
        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* Left Column: Editorial Step List */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {STEPS.map((step, index) => {
              const isActive = activeIndex === index;
              return (
                <div key={step.number} className="border-b border-[#1A1711]/10 first:border-t">
                  <button
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    style={{ outline: 'none' }}
                    className={`w-full text-left transition-colors duration-500 px-5 md:px-8 rounded-none outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                      isActive ? 'bg-white py-6 md:py-7' : 'bg-transparent py-5 md:py-6'
                    }`}
                  >
                    <div className="w-full flex items-center justify-between gap-6">
                      <div className="flex items-center gap-4 md:gap-5 min-w-0">
                        <h3
                          className={`font-sans uppercase font-semibold tracking-[0.5px] leading-[1.1] transition-all duration-500 ${
                            isActive
                              ? 'text-[#1A1711] text-[clamp(22px,2.4vw,34px)]'
                              : 'text-[#1A1711]/70 text-[clamp(20px,2.1vw,30px)]'
                          }`}
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {step.title}
                        </h3>
                        <motion.span
                          animate={{ x: isActive ? 6 : 0 }}
                          transition={{ duration: 0.4, ease: 'easeOut' }}
                          className={`flex-shrink-0 transition-colors duration-300 ${
                            isActive ? 'text-[#8A6A28]' : 'text-[#1A1711]/40'
                          }`}
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="13 6 19 12 13 18"></polyline>
                          </svg>
                        </motion.span>
                      </div>

                      <span
                        className={`flex-shrink-0 text-[13px] md:text-[14px] tracking-[1px] tabular-nums transition-colors duration-300 ${
                          isActive ? 'text-[#1A1711]' : 'text-[#1A1711]/50'
                        }`}
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        00{index + 1}/00{STEPS.length}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p
                            className="pt-3 text-[#1A1711]/60 text-[14px] md:text-[15px] leading-[1.75] max-w-[540px]"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {step.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Changing Image */}
          <div className="lg:col-span-5 flex flex-col justify-stretch">
            <div className="relative w-full flex-grow min-h-[400px] lg:min-h-0 bg-cover bg-center overflow-hidden border border-[#1A1711]/10 rounded-none shadow-2xl shadow-black/[0.05]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${STEPS[activeIndex].image}')` }}
                >
                  {/* Subtle luxurious overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1711]/10 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
