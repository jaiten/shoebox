/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';
import { NAV_ROUTES } from '../routes';
import { EASE, DURATION } from '../motion';

interface HeaderProps {
  onPartnerClick: () => void;
  /** Pushes a route path and scrolls to its section. */
  onNavigate: (path: string) => void;
  /** Section currently in view, used to mark the active nav item. */
  activeSectionId: string;
}

export default function Header({ onPartnerClick, onNavigate, activeSectionId }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? (y / total) * 100 : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <nav
        className={`site-header fixed top-0 w-full h-20 md:h-24 z-50 ${
          scrolled
            ? 'bg-[#faf8f2]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(26,57,41,0.06)] border-b border-[#1A3929]/8'
            : 'bg-[#faf8f2]/95 backdrop-blur-xl border-b border-black/5'
        }`}
        id="headerNav"
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full h-full gap-2 sm:gap-3">
          <a
            href="/"
            className="w-[50%] max-w-[12rem] sm:w-56 sm:max-w-none lg:w-52 xl:w-64 flex items-center justify-start select-none transition-opacity duration-150 ease-standard hover:opacity-80 shrink-0"
            onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}
            aria-label="Shoebox Investments — home"
          >
            <Logo decorative className="block w-full h-auto" />
          </a>

          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {NAV_ROUTES.map((route) => {
              const isActive = route.sectionId === activeSectionId;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => { e.preventDefault(); handleNavClick(route.path); }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative group font-sans text-[12px] xl:text-[13px] font-semibold tracking-wider transition-colors duration-150 ease-standard uppercase cursor-pointer py-1 whitespace-nowrap ${
                    isActive ? 'text-[#1A3929]' : 'text-neutral-700 hover:text-[#1A3929]'
                  }`}
                >
                  {route.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#c4a25a] transition-transform duration-150 ease-standard ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
            <button
              onClick={onPartnerClick}
              className="relative overflow-hidden px-5 xl:px-6 py-3 bg-[#1A3929] text-white font-sans text-[11px] xl:text-xs font-bold uppercase tracking-widest transition-transform duration-150 ease-standard active:scale-[0.98] group cursor-pointer whitespace-nowrap"
            >
              <span className="relative z-10 group-hover:text-[#1A3929] transition-colors duration-150 ease-standard">PARTNER WITH US</span>
              <span aria-hidden="true" className="absolute inset-0 bg-[#c4a25a] translate-y-full group-hover:translate-y-0 transition-transform duration-150 ease-standard" />
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              onClick={onPartnerClick}
              className="px-3 sm:px-4 py-2 sm:py-2.5 bg-[#1A3929] text-white font-sans text-[11px] font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer"
            >
              Contact
            </button>
            <button
              className="text-[#1A3929] p-1.5 sm:p-2 shrink-0"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DURATION.overlay, ease: EASE }}
              id="mobile-navigation"
              className="lg:hidden absolute top-20 md:top-24 left-0 w-full bg-white border-b border-[#1A3929]/10 shadow-lg z-40 py-5 px-4 sm:px-6"
            >
              <div className="flex flex-col gap-4">
                {NAV_ROUTES.map((route, i) => (
                  <motion.a
                    key={route.path}
                    href={route.path}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i, 5) * 0.05, duration: DURATION.hover, ease: EASE }}
                    onClick={(e) => { e.preventDefault(); handleNavClick(route.path); }}
                    aria-current={route.sectionId === activeSectionId ? 'page' : undefined}
                    className={`text-left py-2 font-sans text-md font-semibold tracking-wider transition-colors uppercase ${
                      route.sectionId === activeSectionId
                        ? 'text-[#1A3929]'
                        : 'text-neutral-600 hover:text-[#1A3929]'
                    }`}
                  >
                    {route.label}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: DURATION.hover, ease: EASE }}
                  onClick={() => { setIsOpen(false); onPartnerClick(); }}
                  className="w-full text-center py-4 bg-[#1A3929] text-white font-sans text-sm font-bold uppercase tracking-widest hover:bg-[#c4a25a] transition-colors duration-150 ease-standard mt-2"
                >
                  PARTNER WITH US
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
