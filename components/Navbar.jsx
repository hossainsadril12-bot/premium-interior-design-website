'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_MENU } from '@/lib/constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#1A1711]/95 backdrop-blur-md border-b border-[#D6B56D]/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[60px]">
          <div className="flex items-center justify-between h-[72px] lg:h-[80px]">

            {/* Logo — left aligned */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex flex-col leading-none">
                <span
                  className="font-serif text-[22px] font-semibold tracking-wide text-[#F8F5EF] group-hover:text-[#D6B56D] transition-colors duration-300"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  STUDIO
                </span>
                <span
                  className="text-[9px] font-sans tracking-[3px] uppercase text-[#D6B56D] mt-0.5"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Interior Design
                </span>
              </div>
            </Link>

            {/* Desktop Nav — center */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_MENU.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: 'easeOut' }}
                >
                  <Link
                    href={item.href}
                    className={`relative text-[13px] font-sans font-medium tracking-wide transition-colors duration-300 group
                      ${pathname === item.href
                        ? 'text-[#D6B56D]'
                        : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
                      }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-px bg-[#D6B56D] transition-all duration-300
                      ${pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Desktop CTA — right */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
              className="hidden lg:block"
            >
              <Link
                href="/contact"
                className="inline-block px-6 py-2.5 text-[12px] font-sans font-semibold tracking-[1.5px] uppercase border border-[#F8F5EF]/40 text-[#F8F5EF] backdrop-blur-sm bg-white/5 hover:bg-[#F8F5EF] hover:text-[#D6B56D] hover:border-[#F8F5EF] transition-all duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Book a Consultation
              </Link>
            </motion.div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="block w-6 h-px bg-[#F8F5EF]"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-6 h-px bg-[#F8F5EF]"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
                className="block w-6 h-px bg-[#F8F5EF]"
              />
            </button>

          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[#1A1711] flex flex-col px-5 pt-[100px] pb-10"
          >
            <nav className="flex flex-col gap-1">
              {NAV_MENU.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <Link
                    href={item.href}
                    className={`block py-4 border-b border-[#F8F5EF]/10 font-serif text-[28px] font-medium transition-colors duration-200
                      ${pathname === item.href ? 'text-[#D6B56D]' : 'text-[#F8F5EF]'}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
              className="mt-10"
            >
              <Link
                href="/contact"
                className="block w-full text-center py-4 border border-[#D6B56D] text-[#D6B56D] font-sans text-[12px] font-semibold tracking-[2px] uppercase hover:bg-[#D6B56D] hover:text-[#1A1711] transition-all duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Book a Consultation
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="mt-auto text-[#F8F5EF]/30 font-sans text-[11px] tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Premium Interior Design · Dhaka, Bangladesh
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
