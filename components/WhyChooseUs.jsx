'use client';

import { motion } from 'framer-motion';

const POINTS = [
  {
    id: '01',
    title: 'Tailored for You',
    description: 'Every design is created around your lifestyle, preferences, and space.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
    isTaller: false,
  },
  {
    id: '02',
    title: 'Luxury with Purpose',
    description: 'We balance beauty with comfort, function, and long-term usability.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?q=80&w=800&auto=format&fit=crop',
    isTaller: true,
  },
  {
    id: '03',
    title: 'Detail-Driven',
    description: 'From lighting to texture, every element is selected with care.',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=800&auto=format&fit=crop',
    isTaller: false,
  },
  {
    id: '04',
    title: 'Complete Guidance',
    description: 'We guide you from the first idea to final styling with a clear step-by-step process.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop',
    isTaller: true,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F8F5EF] py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20 lg:mb-24">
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
              Why Clients Trust Us
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="text-[#1A1711] font-serif font-semibold leading-[1.08] text-[clamp(32px,4vw,56px)] max-w-[800px] mt-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Premium Design, Thoughtful Planning, Refined Execution
          </motion.h2>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 xl:gap-8 items-start">
          {POINTS.map((point, index) => {
            const isEven = index % 2 === 1; // 2nd and 4th cards are taller
            return (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                className="flex flex-col w-full group"
              >
                {/* Image Container */}
                <div
                  className={`relative w-full overflow-hidden border border-[#1A1711]/5 bg-[#1A1A18]/5 ${
                    isEven ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                >
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.045 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    <img
                      src={point.image}
                      alt={point.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                  {/* Premium overlay shading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1711]/5 to-transparent pointer-events-none" />
                </div>

                {/* Content Layout depends on even/odd mapping to replicate reference */}
                {!isEven ? (
                  // Short Cards (1st & 3rd): Stacked layout
                  <div className="flex flex-col mt-6">
                    <h3
                      className="font-sans font-semibold text-[18px] lg:text-[20px] text-[#1A1711] leading-snug"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {point.title}
                    </h3>
                    <p
                      className="font-sans text-[14px] text-[#1A1711]/60 mt-2 leading-[1.6]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {point.description}
                    </p>
                    <button
                      className="inline-flex items-center justify-center self-start border border-[#1A1711] rounded-none px-5 py-2 mt-5 text-[11px] font-sans font-semibold tracking-wider text-[#1A1711] hover:bg-[#1A1711] hover:text-[#F8F5EF] transition-all duration-300"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Learn More
                    </button>
                  </div>
                ) : (
                  // Tall Cards (2nd & 4th): Side-by-side flex layout for title/description + button
                  <div className="flex items-start justify-between gap-4 mt-6">
                    <div className="flex-1">
                      <h3
                        className="font-sans font-semibold text-[18px] lg:text-[20px] text-[#1A1711] leading-snug"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {point.title}
                      </h3>
                      <p
                        className="font-sans text-[14px] text-[#1A1711]/60 mt-2 leading-[1.6]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {point.description}
                      </p>
                    </div>
                    <button
                      className="flex-shrink-0 border border-[#1A1711] rounded-none px-5 py-2 mt-1.5 text-[11px] font-sans font-semibold tracking-wider text-[#1A1711] hover:bg-[#1A1711] hover:text-[#F8F5EF] transition-all duration-300"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Learn More
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
