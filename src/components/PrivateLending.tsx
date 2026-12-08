/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Banknote, CalendarClock, FileCheck2, Landmark, MapPinned, ShieldCheck } from 'lucide-react';

interface PrivateLendingProps {
  /** Scrolls to the lending application and preselects the request type. */
  onApply: (requestType: 'borrow' | 'project') => void;
}

const TERMS = [
  {
    icon: Banknote,
    label: 'Rate',
    value: '10–15% per annum',
    detail: 'Plus fees. Priced per file against security, loan-to-value, and term.',
  },
  {
    icon: CalendarClock,
    label: 'Term',
    value: '1 to 12 months',
    detail: 'Short-term by design, with a defined exit from sale, refinance, or completion.',
  },
  {
    icon: ShieldCheck,
    label: 'Security',
    value: 'First & second mortgages',
    detail: 'Registered against the subject property, with personal or corporate covenant where warranted.',
  },
  {
    icon: MapPinned,
    label: 'Markets',
    value: 'BC, GTA & Miami',
    detail: 'Lower Mainland, Greater Victoria, the Greater Toronto Area, and South Florida.',
  },
];

const USE_OF_FUNDS = [
  'Land and site acquisition',
  'Bridge to sale or refinance',
  'Construction and servicing draws',
  'Equity take-out against existing property',
  'Deposit and closing shortfalls',
  'Rezoning and approvals carry',
];

export default function PrivateLending({ onApply }: PrivateLendingProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#0e2116] py-20 md:py-28 border-y border-[#c4a25a]/15"
      id="private-lending"
      aria-labelledby="private-lending-heading"
    >
      <div
        className="absolute -top-32 right-0 w-[640px] h-[640px] rounded-full pointer-events-none animate-drift"
        style={{ background: 'radial-gradient(circle, rgba(196,162,90,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#c4a25a]">
              Private Lending
            </span>
          </div>

          <h2
            id="private-lending-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#faf8f2] mb-6 leading-[1.12]"
          >
            Short-Term Capital, Secured Against Real Property.
          </h2>

          <p className="font-sans text-base md:text-lg text-white/90 leading-[1.8] mb-4">
            We fund developers, builders, and property owners who need certainty and speed — bridge
            financing and secured first and second mortgages on terms measured in months, not years.
          </p>
          <p className="font-sans text-sm md:text-base text-white/75 leading-[1.8]">
            Rates are typically <strong className="font-semibold text-[#d8bf88]">10% to 15% per annum plus fees</strong>,
            on terms from <strong className="font-semibold text-[#d8bf88]">1 to 12 months</strong>. We lend our own
            capital, so we can look at a file quickly and give you a straight answer.
          </p>
        </motion.div>

        {/* Indicative terms */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {TERMS.map((term, index) => (
            <motion.div
              key={term.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="mandate-card flex flex-col gap-3 rounded-2xl border border-white/10 p-6 md:p-7"
            >
              <term.icon className="h-5 w-5 text-[#c4a25a]" aria-hidden="true" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
                {term.label}
              </span>
              <p className="font-serif text-xl md:text-2xl font-normal leading-tight text-[#faf8f2]">
                {term.value}
              </p>
              <p className="font-sans text-[13px] leading-[1.7] text-white/70">{term.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Two audiences: borrowers, and sponsors raising for a project */}
        <div className="mt-6 md:mt-5 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-4 md:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col rounded-2xl border border-[#c4a25a]/30 bg-[#c4a25a]/[0.07] p-7 sm:p-9"
          >
            <FileCheck2 className="h-6 w-6 text-[#c4a25a] mb-5" aria-hidden="true" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#d8bf88] mb-3">
              I need financing
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#faf8f2] mb-4">
              Apply for a short-term loan.
            </h3>
            <p className="font-sans text-sm sm:text-base leading-[1.8] text-white/80 flex-1">
              Tell us the amount, the property, the position you can offer, and how the loan gets
              repaid. Applications are reviewed by our team directly — no broker chain, no committee.
            </p>
            <button
              onClick={() => onApply('borrow')}
              className="mt-7 self-start rounded-full relative overflow-hidden px-7 py-4 bg-[#c4a25a] text-[#0e2116] font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                Start Your Application <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="absolute inset-0 bg-[#1a3929] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mandate-card flex flex-col rounded-2xl border border-white/10 p-7 sm:p-9"
          >
            <Landmark className="h-6 w-6 text-[#c4a25a] mb-5" aria-hidden="true" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#d8bf88] mb-3">
              I'm raising for a project
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#faf8f2] mb-4">
              Looking for private funding?
            </h3>
            <p className="font-sans text-sm sm:text-base leading-[1.8] text-white/80 flex-1">
              If you are seeking private capital for a project, send us the details and we will
              discuss terms with you — typically 10% to 15% per annum plus fees, over 1 to 12 months,
              structured around the project and its exit.
            </p>
            <button
              onClick={() => onApply('project')}
              className="mt-7 self-start flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-[#c4a25a] hover:gap-4 hover:text-[#d4b472] transition-all duration-300 cursor-pointer"
            >
              Discuss Your Project <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Use of funds */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 md:mt-16 border-t border-white/10 pt-10"
        >
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#c4a25a] mb-6">
            What We Fund
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
            {USE_OF_FUNDS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4a25a]" aria-hidden="true" />
                <span className="font-sans text-sm leading-[1.7] text-white/85">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-4xl font-serif text-xs md:text-sm italic leading-relaxed text-white/60">
            Rates, fees, and terms shown are indicative only. Every file is underwritten and quoted
            individually against the security offered, loan-to-value, term, and borrower covenant.
            Nothing on this page is an offer, commitment, or agreement to lend.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
