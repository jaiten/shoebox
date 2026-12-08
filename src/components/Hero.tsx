/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data';
import SectionLabel from './SectionLabel';
import { EASE } from '../motion';

interface HeroProps {
  onContactClick: (type?: string) => void;
  /** Navigates to the /projects route. */
  onViewProjects: () => void;
}

export default function Hero({ onContactClick, onViewProjects }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-section relative min-h-[90svh] md:min-h-screen flex flex-col pt-20 md:pt-24 overflow-hidden bg-[#0e2116]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Sophisticated architectural coastal skyline of real estate development assets"
          className="hero-image w-full h-full object-cover select-none"
        />
        <div className="hero-shade absolute inset-0" />
        <div
          className="absolute bottom-0 left-0 w-2/3 h-1/2 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(196,162,90,0.10) 0%, transparent 65%)' }}
        />
      </div>

      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full py-16 md:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mb-8"
          >
            <SectionLabel tone="dark" className="text-[#d4b472]">
              Head Office: Vancouver, Canada
            </SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            className="hero-title font-serif font-normal tracking-[-0.03em] text-[#faf8f2] mb-7 leading-[1.06]"
          >
            Strategic Investments.<br />
            Real Assets.<br />
            <span className="text-[#d8bf88] italic">Long-Term Vision.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            className="font-sans text-base md:text-lg text-white/90 mb-9 md:mb-11 max-w-xl leading-[1.75]"
          >
            Based in Vancouver, Shoebox Investments acquires MSPs and MSSPs, invests at the ground level in real estate development, and provides short-term real estate financing at rates typically between 10% and 15% per annum plus fees.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <button
              onClick={() => onContactClick('MSP/Technology')}
              className="rounded-full relative overflow-hidden w-full sm:w-auto px-6 sm:px-10 py-4 sm:py-5 bg-[#c4a25a] text-[#0e2116] font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-widest text-center transition-transform duration-150 ease-standard active:scale-[0.98] cursor-pointer group"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-150 ease-standard">Sell Your MSP</span>
              <span aria-hidden="true" className="absolute inset-0 bg-[#1a3929] translate-y-full group-hover:translate-y-0 transition-transform duration-150 ease-standard" />
            </button>
            <button
              onClick={onViewProjects}
              className="rounded-full w-full sm:w-auto px-6 sm:px-10 py-4 sm:py-5 border border-[#c4a25a]/40 text-white font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-widest text-center backdrop-blur-sm transition-[color,background-color,border-color,transform] duration-150 ease-standard hover:border-[#c4a25a] hover:bg-[#c4a25a]/10 hover:text-[#d4b472] active:scale-[0.98] cursor-pointer"
            >
              View All Assets
            </button>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
