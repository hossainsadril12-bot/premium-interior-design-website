'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/* ─── Data ───────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: '01',
    name: 'Gulshan Luxury Residence',
    category: 'Residential Interior',
    location: 'Gulshan, Dhaka',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&auto=format&fit=crop&q=80',
  },
  {
    id: '02',
    name: 'Banani Modern Apartment',
    category: 'Apartment Interior',
    location: 'Banani, Dhaka',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=2000&auto=format&fit=crop&q=80',
  },
  {
    id: '03',
    name: 'Dhanmondi Family Home',
    category: 'Residential Interior',
    location: 'Dhanmondi, Dhaka',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&auto=format&fit=crop&q=80',
  },
  {
    id: '04',
    name: 'Premium Corporate Lounge',
    category: 'Commercial Interior',
    location: 'Motijheel, Dhaka',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&auto=format&fit=crop&q=80',
  },
];

const TOTAL = PROJECTS.length;

const STRIP_KEYS = [0, 0.22, 0.3, 0.47, 0.55, 0.72, 0.8, 1];
const STRIP_VALS_RAW = [0, 0, -25, -25, -50, -50, -75, -75];

const PANEL_WINDOWS = [
  {
    op: [[0, 0.22, 0.3], [1, 1, 0]],
    cat: [[0, 0.22, 0.3], ['0%', '0%', '-55%']],
    ttl: [[0, 0.22, 0.3], ['0%', '0%', '-115%']],
  },
  {
    op: [[0.22, 0.3, 0.47, 0.55], [0, 1, 1, 0]],
    cat: [[0.22, 0.32, 0.47, 0.55], ['55%', '0%', '0%', '-55%']],
    ttl: [[0.22, 0.34, 0.47, 0.55], ['115%', '0%', '0%', '-115%']],
  },
  {
    op: [[0.47, 0.55, 0.72, 0.8], [0, 1, 1, 0]],
    cat: [[0.47, 0.57, 0.72, 0.8], ['55%', '0%', '0%', '-55%']],
    ttl: [[0.47, 0.59, 0.72, 0.8], ['115%', '0%', '0%', '-115%']],
  },
  {
    op: [[0.72, 0.8, 1], [0, 1, 1]],
    cat: [[0.72, 0.82, 1], ['55%', '0%', '0%']],
    ttl: [[0.72, 0.84, 1], ['115%', '0%', '0%']],
  },
];

/* ─── Single content panel ───────────────────────────────────── */
function Panel({ progress, project, win }) {
  const opacity = useTransform(progress, win.op[0], win.op[1]);
  const catX = useTransform(progress, win.cat[0], win.cat[1]);
  const titleY = useTransform(progress, win.ttl[0], win.ttl[1]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 z-10 flex flex-col justify-between p-[7vw] sm:p-[6vw] pointer-events-none"
    >
      {/* Top bar */}
      <div className="flex items-start justify-between">
        <span
          className="text-[11px] sm:text-xs tracking-[0.32em] uppercase"
          style={{ color: '#D6B56D' }}
        >
          Selected&nbsp;Works
        </span>
        <span
          className="font-serif text-sm sm:text-base tracking-[0.1em]"
          style={{ color: 'rgba(248,245,239,0.85)' }}
        >
          {project.id}
          <span style={{ color: 'rgba(248,245,239,0.4)' }}> — 0{TOTAL}</span>
        </span>
      </div>

      {/* Bottom block */}
      <div>
        <div className="overflow-hidden mb-3 sm:mb-4">
          <motion.span
            style={{ x: catX }}
            className="inline-block text-[11px] sm:text-xs tracking-[0.28em] uppercase"
          >
            <span style={{ color: '#D6B56D' }}>{project.category}</span>
            <span style={{ color: 'rgba(248,245,239,0.65)' }} className="ml-4">
              {project.location}
            </span>
          </motion.span>
        </div>

        <div className="overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <motion.h2
            style={{ y: titleY, color: '#F8F5EF' }}
            className="font-serif leading-[0.98] max-w-[16ch]"
          >
            <span
              className="block"
              style={{ fontSize: 'clamp(40px, 7vw, 96px)' }}
            >
              {project.name}
            </span>
          </motion.h2>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────────── */
export default function FeaturedProjects() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001,
  });

  const stripXRaw = useTransform(progress, STRIP_KEYS, STRIP_VALS_RAW);
  const stripX = useTransform(stripXRaw, (val) => `${val}%`);
  const barScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh] -mt-[120px]"
      style={{ backgroundColor: '#0B0B0A' }}
    >
      {/* Sticky stage */}
      <div className="sticky top-0 h-[100dvh] min-h-screen w-full overflow-hidden isolate">

        {/* Background image strip (400%) */}
        <motion.div
          style={{ x: stripX }}
          className="absolute left-0 top-0 z-0 flex h-[100dvh] min-h-screen w-[400%] will-change-transform"
        >
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="relative h-[100dvh] min-h-screen w-1/4 flex-shrink-0 overflow-hidden"
            >
              <img
                src={p.image}
                alt={p.name}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: 'center center' }}
                draggable={false}
              />
              {/* Cinematic legibility overlays */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(11,11,10,0.92) 0%, rgba(11,11,10,0.35) 45%, rgba(11,11,10,0.15) 100%)',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to right, rgba(11,11,10,0.55) 0%, transparent 55%)',
                }}
              />
            </div>
          ))}
        </motion.div>

        {/* Stacked content panels */}
        {PROJECTS.map((project, i) => (
          <Panel
            key={project.id}
            progress={progress}
            project={project}
            win={PANEL_WINDOWS[i]}
          />
        ))}

        {/* Bottom progress rule */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 h-px"
          style={{ backgroundColor: 'rgba(214,181,109,0.18)' }}
        >
          <motion.div
            style={{ scaleX: barScale, originX: 0, backgroundColor: '#D6B56D' }}
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
