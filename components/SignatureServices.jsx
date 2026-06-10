'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Building2, Store, Palette } from 'lucide-react';

// ─── Brand texture: SVG noise grain + warm radial glow ───────────────────────
const TEXTURE_BG = `
  radial-gradient(ellipse 60% 50% at 25% 60%, #18120600 0%, #18120618 40%, transparent 70%),
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)' opacity='0.038'/%3E%3C/svg%3E")
`.trim();

// ─── Service data — exact CLAUDE.md §17 content ──────────────────────────────
const SERVICES = [
  {
    Icon: Home,
    number: '01',
    title: 'Residential Interior',
    body: 'Elegant homes designed for comfort, warmth, and everyday luxury.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop',
  },
  {
    Icon: Building2,
    number: '02',
    title: 'Apartment Interior',
    body: 'Smart and sophisticated apartment interiors created to maximize space, beauty, and function.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=900&auto=format&fit=crop',
  },
  {
    Icon: Store,
    number: '03',
    title: 'Commercial Interior',
    body: 'Premium offices, restaurants, boutiques, and business spaces designed to create a strong impression.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=900&auto=format&fit=crop',
  },
  {
    Icon: Palette,
    number: '04',
    title: 'Custom Styling',
    body: 'Furniture, lighting, textures, art, and decor carefully selected to complete your space.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=900&auto=format&fit=crop',
  },
];

export default function SignatureServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);
  const sentinelRefs = useRef([]);

  // Scroll-proximity detection — same pattern as TimeLine_01
  useEffect(() => {
    let frame;
    const update = () => {
      frame = requestAnimationFrame(update);
      const centerY = window.innerHeight / 3;
      let best = 0;
      let bestDist = Infinity;
      sentinelRefs.current.forEach((node, i) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - centerY);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      if (best !== activeRef.current) {
        activeRef.current = best;
        setActiveIndex(best);
      }
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      className="relative py-24 md:py-32 lg:py-40"
      style={{ backgroundColor: '#1A1711', backgroundImage: TEXTURE_BG }}
    >
      {/* Subtle top edge separator */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6B56D]/20 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px]">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-20 md:mb-28 lg:mb-32"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6B56D] flex-shrink-0" />
            <span
              className="text-[#D6B56D] text-[11px] font-semibold tracking-[2.5px] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              What We Design
            </span>
          </div>
          <h2
            className="text-[#F8F5EF] font-serif font-semibold leading-[1.05] text-[clamp(34px,4.5vw,64px)] max-w-[580px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Interior Solutions for Refined Living
          </h2>
        </motion.div>

        {/* ── Timeline entries ── */}
        <div className="space-y-24 md:space-y-32">
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            const { Icon } = service;

            return (
              <div
                key={service.title}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-start"
                aria-current={isActive ? 'true' : 'false'}
              >
                {/* Invisible sentinel for scroll detection */}
                <div
                  ref={(el) => { sentinelRefs.current[index] = el; }}
                  aria-hidden="true"
                  className="absolute -top-32 left-0 h-8 w-1 opacity-0 pointer-events-none"
                />

                {/* ── Left: sticky meta column ── */}
                <div className="md:col-span-3 lg:col-span-3 xl:col-span-3 md:sticky md:top-40 h-min flex flex-row items-center md:flex-col md:items-start gap-5 z-10">
                  <div className="flex items-center md:items-start gap-6">

                    {/* Icon square */}
                    <div
                      className="w-12 h-12 flex items-center justify-center flex-shrink-0 transition-all duration-500 rounded-sm mt-1"
                      style={{
                        backgroundColor: isActive ? '#D6B56D' : '#1A1A18',
                        border: `1px solid ${isActive ? 'transparent' : 'rgba(248,245,239,0.08)'}`,
                      }}
                    >
                      <Icon
                        size={20}
                        style={{ color: isActive ? '#1A1711' : 'rgba(248,245,239,0.35)' }}
                        className="transition-colors duration-500"
                      />
                    </div>

                    {/* Number Only - Inter Font */}
                    <span
                      className="text-[56px] font-light tracking-tight leading-none transition-colors duration-500"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: isActive ? '#F8F5EF' : 'rgba(248,245,239,0.15)',
                      }}
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* Vertical connector line */}
                  {index < SERVICES.length - 1 && (
                    <div
                      className="hidden md:block ml-[23px] mt-8 w-[1px] h-24 transition-colors duration-500"
                      style={{
                        background: isActive 
                          ? 'linear-gradient(to bottom, rgba(214,181,109,0.4), transparent)'
                          : 'linear-gradient(to bottom, rgba(248,245,239,0.1), transparent)',
                      }}
                    />
                  )}
                </div>

                {/* ── Right: content card (Centered) ── */}
                <div className="md:col-span-9 lg:col-span-8 lg:col-start-4 xl:col-span-6 xl:col-start-4 flex justify-center w-full z-20">
                  <article
                  className="flex-1 md:max-w-[640px] transition-all duration-500 overflow-hidden"
                  style={{
                    border: `1px solid ${isActive ? 'rgba(214,181,109,0.2)' : 'rgba(248,245,239,0.05)'}`,
                    backgroundColor: isActive ? '#1A1A18' : 'transparent',
                  }}
                >
                  {/* Image — expands on active */}
                  <div
                    className="grid transition-all duration-600"
                    style={{ gridTemplateRows: isActive ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-64 object-cover transition-transform duration-700"
                          style={{ transform: isActive ? 'scale(1)' : 'scale(1.04)' }}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="p-6 md:p-8 space-y-3">

                    {/* Service heading — Playfair Display */}
                    <h3
                      className="font-serif font-semibold leading-tight transition-colors duration-500"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 'clamp(20px, 2vw, 26px)',
                        color: isActive ? '#F8F5EF' : 'rgba(248,245,239,0.45)',
                      }}
                    >
                      {service.title}
                    </h3>

                    {/* Body — always present, truncated when inactive */}
                    <p
                      className="leading-relaxed transition-all duration-400"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '15px',
                        lineHeight: '1.7',
                        color: isActive ? 'rgba(248,245,239,0.65)' : 'rgba(248,245,239,0.22)',
                        display: '-webkit-box',
                        WebkitLineClamp: isActive ? 'unset' : 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: isActive ? 'visible' : 'hidden',
                      }}
                    >
                      {service.body}
                    </p>

                    {/* Expandable footer — gold line + link */}
                    <div
                      className="grid transition-all duration-500"
                      style={{
                        gridTemplateRows: isActive ? '1fr' : '0fr',
                        opacity: isActive ? 1 : 0,
                        transitionDelay: isActive ? '150ms' : '0ms',
                      }}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-4 flex items-center justify-between">
                          {/* Gold accent line */}
                          <div className="w-8 h-[1px] bg-[#D6B56D]" />

                          {/* Inline link */}
                          <Link
                            href="/services"
                            className="group inline-flex items-center gap-2 transition-all duration-300"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '11px',
                              fontWeight: 600,
                              letterSpacing: '1.8px',
                              color: '#D6B56D',
                              textTransform: 'uppercase',
                            }}
                          >
                            Learn More
                            <svg
                              width="10" height="10" viewBox="0 0 10 10" fill="none"
                              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            >
                              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            );
          })}
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="mt-24 md:mt-32 flex justify-start md:justify-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D6B56D] text-[#1A1711] text-[11px] font-semibold tracking-[2px] uppercase transition-all duration-300 hover:bg-[#F8F5EF]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Explore Our Services
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
              <path d="M1 5H11M7 1L11 5L7 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>

      </div>

      {/* Subtle bottom edge separator */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6B56D]/15 to-transparent" />
    </section>
  );
}
