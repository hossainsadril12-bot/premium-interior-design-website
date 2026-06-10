'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

/* ─── Testimonial data ──────────────────────────────────────── */
const TESTIMONIALS = [
  {
    id: 1,
    title: 'Understood our taste perfectly',
    date: '12 May',
    body: 'They understood our taste from the beginning and transformed our home into a space that feels elegant, peaceful, and truly personal.',
    author: 'Fahim Ahmed',
    role: 'Residential Client',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=480&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'A breathtaking transformation',
    date: '28 Feb',
    body: 'The design team delivered a masterpiece. Every corner of our apartment reflects comfort, function, and quiet luxury. A completely transparent process.',
    author: 'Nadia Islam',
    role: 'Apartment Client',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=480&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Highly professional execution',
    date: '04 Nov',
    body: 'They transformed our corporate lounge into a refined space that impresses our clients. The execution was flawless, timely, and detail-driven.',
    author: 'Sadman Sakib',
    role: 'Commercial Client',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=480&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'Vision elevated beyond dreams',
    date: '19 Aug',
    body: 'We had a vision, and they made it even better. The space feels timeless, warm, and completely ours. We would recommend them without hesitation.',
    author: 'Reza Hossain',
    role: 'Residential Client',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    photo:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=480&auto=format&fit=crop&q=80',
  },
];

/* ─── Star rating ────────────────────────────────────────────── */
function StarRating({ count = 5, small = false }) {
  const size = small ? 11 : 14;
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" className="fill-[#D6B56D]">
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192L12 .587z" />
        </svg>
      ))}
    </div>
  );
}

/* ─── Single testimonial card ────────────────────────────────── */
function TestimonialCard({ data, isCenter, showPhoto, onMouseEnter, onMouseLeave }) {
  return (
    <div
      className="relative overflow-hidden flex-shrink-0 cursor-pointer rounded-sm"
      style={{
        width: isCenter ? 'clamp(300px, 28vw, 400px)' : 'clamp(260px, 24vw, 340px)',
        height: isCenter ? 'clamp(300px, 28vw, 400px)' : 'clamp(260px, 24vw, 340px)',
        transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: (isCenter || showPhoto) ? 1 : 0.45,
        filter: (isCenter || showPhoto) ? 'blur(0px)' : 'blur(3px)',
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* ── 1. Photo / video background layer ─────────────────── */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: showPhoto ? 1 : 0, scale: showPhoto ? 1 : 1.05 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={data.photo}
          alt={data.author}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(11,11,10,0.90) 0%, rgba(11,11,10,0.30) 55%, rgba(11,11,10,0.60) 100%)',
          }}
        />
      </motion.div>

      {/* ── 2. Play button (photo state center) ───────────────── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        animate={{ opacity: showPhoto ? 1 : 0, scale: showPhoto ? 1 : 0 }}
        transition={{ duration: 0.5, delay: showPhoto ? 0.1 : 0, type: "spring", stiffness: 200, damping: 20 }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ backgroundColor: '#D6B56D' }}
        >
          <Play
            size={20}
            fill="#1A1711"
            className="text-[#1A1711] ml-0.5"
          />
        </div>
      </motion.div>

      {/* ── 3. Overlay: avatar + name (photo state, top) ──────── */}
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center gap-3 px-5 py-4 pointer-events-none z-10"
        animate={{ opacity: showPhoto ? 1 : 0 }}
        transition={{ duration: 0.4, delay: showPhoto ? 0.15 : 0 }}
      >
        <img
          src={data.avatar}
          alt={data.author}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          style={{ border: '1.5px solid rgba(214,181,109,0.55)' }}
        />
        <div>
          <p
            className="text-[12px] font-semibold text-[#F8F5EF] leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {data.author}
          </p>
          <p
            className="text-[10px] tracking-[0.15em] uppercase mt-0.5"
            style={{ color: '#D6B56D', fontFamily: "'Inter', sans-serif" }}
          >
            {data.role}
          </p>
        </div>
      </motion.div>

      {/* ── 4. Overlay: stars + date (photo state, bottom) ────── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-5 py-4 pointer-events-none z-10"
        animate={{ opacity: showPhoto ? 1 : 0 }}
        transition={{ duration: 0.4, delay: showPhoto ? 0.18 : 0 }}
      >
        <StarRating small />
        <span
          className="text-[11px] tracking-wide"
          style={{ color: 'rgba(248,245,239,0.60)', fontFamily: "'Inter', sans-serif" }}
        >
          {data.date}
        </span>
      </motion.div>

      {/* ── 5. Text content layer (resting state) ──────────────── */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 border border-[#D6B56D]/15"
        style={{ background: 'linear-gradient(to bottom, #2A2620, #1D1B17)' }}
        animate={{ 
          opacity: showPhoto ? 0 : 1, 
          scale: showPhoto ? 1.05 : 1,
          filter: showPhoto ? 'blur(12px)' : 'blur(0px)'
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header: avatar + name + small play hint */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={data.avatar}
              alt={data.author}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              style={{ border: '2px solid rgba(214,181,109,0.38)' }}
            />
            <div>
              <p
                className="text-[13px] font-semibold text-[#F8F5EF] leading-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {data.author}
              </p>
              <p
                className="text-[10px] tracking-[0.12em] uppercase mt-0.5"
                style={{ color: '#D6B56D', fontFamily: "'Inter', sans-serif" }}
              >
                {data.role}
              </p>
            </div>
          </div>
          {/* Subtle play hint icon */}
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              backgroundColor: 'rgba(214,181,109,0.10)',
              border: '1px solid rgba(214,181,109,0.28)',
            }}
          >
            <Play size={10} fill="#D6B56D" className="text-[#D6B56D] ml-0.5" />
          </div>
        </div>

        {/* Quote block */}
        <div className="flex-1 flex flex-col justify-center py-4">
          <h4
            className="text-[15px] md:text-[16px] font-semibold text-[#F8F5EF] mb-2 md:mb-3 leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &ldquo;{data.title}&rdquo;
          </h4>
          <p
            className="text-[13px] md:text-[14px] leading-relaxed line-clamp-3 md:line-clamp-4"
            style={{ color: 'rgba(248,245,239,0.75)', fontFamily: "'Inter', sans-serif" }}
          >
            {data.body}
          </p>
        </div>

        {/* Footer: stars + date */}
        <div className="flex justify-between items-center">
          <StarRating />
          <span
            className="text-[11px]"
            style={{ color: 'rgba(248,245,239,0.5)', fontFamily: "'Inter', sans-serif" }}
          >
            {data.date}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Section header fade-up ─────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

/* ─── Main section ───────────────────────────────────────────── */
export default function ClientExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);
  const [direction, setDirection] = useState(0);
  const total = TESTIMONIALS.length;

  const goTo = (i) => {
    // Calculate shortest path for direction
    let dir = i > activeIndex ? 1 : -1;
    if (activeIndex === 0 && i === total - 1) dir = -1;
    if (activeIndex === total - 1 && i === 0) dir = 1;
    
    setDirection(dir);
    setActiveIndex((i + total) % total);
    setHoveredId(null);
  };

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = offset.x;
    if (swipe < -50) {
      goTo(activeIndex + 1);
    } else if (swipe > 50) {
      goTo(activeIndex - 1);
    }
  };

  const prevCard = TESTIMONIALS[(activeIndex - 1 + total) % total];
  const centerCard = TESTIMONIALS[activeIndex];
  const nextCard = TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <section
      className="py-20 md:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: '#1A1711' }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px]">

        {/* ── Section Header ───────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#D6B56D' }} />
              <span
                className="text-[11px] font-semibold tracking-[2px] uppercase"
                style={{ color: '#D6B56D', fontFamily: "'Inter', sans-serif" }}
              >
                Client Experience
              </span>
            </motion.div>

            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="font-serif text-[#F8F5EF] leading-[1.06]"
              style={{
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Designed to Feel Effortless<br />
              from Start to Finish
            </motion.h2>
          </div>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={2}
            variants={fadeUp}
            className="text-[15px] leading-relaxed lg:max-w-[400px] lg:text-right"
            style={{ color: 'rgba(248,245,239,0.55)', fontFamily: "'Inter', sans-serif" }}
          >
            Our process is structured, transparent, and personal. We listen carefully, guide
            clearly, and design with intention so your journey feels smooth, inspiring, and premium.
          </motion.p>
        </div>

        {/* ── Cards row ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative overflow-hidden"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 150 : -150, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -150 : 150, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-stretch justify-center gap-4 md:gap-5 w-full cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
            >
              {/* Prev card — desktop only */}
              <div className="hidden md:flex items-center">
                <TestimonialCard
                  data={prevCard}
                  isCenter={false}
                  showPhoto={hoveredId === prevCard.id}
                  onMouseEnter={() => setHoveredId(prevCard.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              </div>

              {/* Center card — always visible */}
              <TestimonialCard
                data={centerCard}
                isCenter={true}
                showPhoto={hoveredId === centerCard.id}
                onMouseEnter={() => setHoveredId(centerCard.id)}
                onMouseLeave={() => setHoveredId(null)}
              />

              {/* Next card — desktop only */}
              <div className="hidden md:flex items-center">
                <TestimonialCard
                  data={nextCard}
                  isCenter={false}
                  showPhoto={hoveredId === nextCard.id}
                  onMouseEnter={() => setHoveredId(nextCard.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ── Navigation + dots ────────────────────────────────── */}
        <div className="flex items-center justify-center gap-5 mt-10">

          {/* Prev arrow */}
          <motion.button
            onClick={() => goTo(activeIndex - 1)}
            whileHover={{ scale: 1.06, x: -3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous testimonial"
            className="w-11 h-11 flex items-center justify-center border cursor-pointer outline-none focus:outline-none focus-visible:outline-none
                       transition-all duration-300 hover:bg-[#F8F5EF] group/btn"
            style={{ borderColor: 'rgba(248,245,239,0.22)' }}
          >
            <ChevronLeft
              size={16}
              className="text-[#F8F5EF] group-hover/btn:text-[#1A1711] transition-colors duration-300"
            />
          </motion.button>

          {/* Progress dots — clickable */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="h-[3px] rounded-full transition-all duration-300 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                style={{
                  width: i === activeIndex ? '24px' : '6px',
                  backgroundColor:
                    i === activeIndex ? '#D6B56D' : 'rgba(248,245,239,0.22)',
                }}
              />
            ))}
          </div>

          {/* Next arrow */}
          <motion.button
            onClick={() => goTo(activeIndex + 1)}
            whileHover={{ scale: 1.06, x: 3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
            className="w-11 h-11 flex items-center justify-center border cursor-pointer outline-none focus:outline-none focus-visible:outline-none
                       transition-all duration-300 hover:bg-[#F8F5EF] group/btn"
            style={{ borderColor: 'rgba(248,245,239,0.22)' }}
          >
            <ChevronRight
              size={16}
              className="text-[#F8F5EF] group-hover/btn:text-[#1A1711] transition-colors duration-300"
            />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
