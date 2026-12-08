/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { EASE } from '../motion';

interface BentoFocusProps {
  onSelectOpportunityType: (type: string) => void;
}

const MANDATES = [
  {
    tag: 'MSP & MSSP Acquisitions',
    headline: '$500K - $1.5M ARR',
    body: 'Actively acquiring and scaling MSPs and MSSPs in Vancouver, Toronto, Miami, New York, and Los Angeles. We seek providers with $500K to $1.5M in annual recurring revenue, supporting growth in cybersecurity, AI, and IT support services.',
    cta: 'Sell Your MSP',
    type: 'MSP/Technology',
    wide: false,
  },
  {
    tag: 'Real Estate Development',
    headline: 'Ground-Level Investment',
    body: 'Investing at the ground level in land assemblies, townhouses, high-rise residential developments, and subdivisions. We partner with developers through strategic joint ventures in growing North American markets.',
    cta: 'Explore Partnership',
    type: 'Real Estate',
    wide: false,
  },
  {
    tag: 'Private Lending',
    headline: '10–15% Per Annum',
    body: 'Short-term bridge financing and secured first and second mortgage loans for institutional and individual property developers, on terms from 1 to 12 months. Rates typically 10% to 15% per annum plus fees, for projects in the Lower Mainland, Greater Victoria, and the GTA.',
    cta: 'Apply for Financing',
    type: 'Private Lending',
    wide: false,
  },
  {
    tag: 'AI & Venture Capital',
    headline: 'Early-Stage Technology',
    body: 'Minority and majority investments in early-stage enterprise software, applied AI platforms, and logistics automation businesses with high barriers to entry and the potential to transform how companies operate and scale.',
    cta: 'Discuss Your Venture',
    type: 'Other Investment',
    wide: false,
  },
  {
    tag: 'Advisory & Mentoring',
    headline: 'Strategy, Growth, Planning',
    body: 'Mentoring and consulting for business owners and startup founders — where to focus, how to grow profitably, and how to plan the next stage. Delivered as focused strategy sessions, ongoing mentoring, or an advisory seat alongside your leadership team.',
    cta: 'Book a Conversation',
    type: 'Advisory/Consulting',
    wide: true,
  },
];

export default function BentoFocus({ onSelectOpportunityType }: BentoFocusProps) {
  return (
    <section className="focus-section bg-[#0e2116] py-20 md:py-28 border-b border-[#c4a25a]/15" id="focus">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-10"
        >
          <SectionLabel tone="dark">What We Do</SectionLabel>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {MANDATES.map((mandate, index) => (
            <motion.div
              key={mandate.tag}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.05, ease: EASE }}
              className={`mandate-card group p-7 sm:p-10 flex flex-col gap-5 border border-white/10 rounded-2xl ${
                mandate.wide ? 'md:col-span-2' : ''
              }`}
            >
              <span className="field-label text-[#d8bf88]">
                <span className="text-white/50 mr-4">0{index + 1}</span>
                {mandate.tag}
              </span>

              <p className="font-serif text-3xl sm:text-4xl font-normal text-[#faf8f2] tracking-tight leading-tight">
                {mandate.headline}
              </p>

              <p className="font-sans text-white/85 text-sm sm:text-base leading-[1.8] flex-1 max-w-lg">
                {mandate.body}
              </p>

              <button
                onClick={() => onSelectOpportunityType(mandate.type)}
                className="mt-2 self-start flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#c4a25a] transition-colors duration-150 ease-standard cursor-pointer group-hover:text-[#d4b472]"
              >
                {mandate.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 transition-transform duration-150 ease-standard group-hover:translate-x-1"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
