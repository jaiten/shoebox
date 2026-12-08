/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Compass, Map, TrendingUp } from 'lucide-react';

interface AdvisoryProps {
  /** Scrolls to the contact form with the advisory enquiry type preselected. */
  onEnquire: () => void;
}

const PILLARS = [
  {
    icon: Compass,
    number: '01',
    title: 'Strategy',
    body:
      'Where the business should be pointed, and what to stop doing. Positioning, pricing, competitive focus, build-or-buy calls, and getting a company ready to raise, acquire, or sell.',
    points: ['Positioning & pricing', 'Build, buy, or partner', 'M&A and exit readiness'],
  },
  {
    icon: TrendingUp,
    number: '02',
    title: 'Growth',
    body:
      'Turning a good product or service into repeatable revenue. Go-to-market, sales process and pipeline discipline, recurring revenue models, margin, and the first key hires.',
    points: ['Go-to-market & sales process', 'Recurring revenue & retention', 'Margin and unit economics'],
  },
  {
    icon: Map,
    number: '03',
    title: 'Planning',
    body:
      'The numbers and the cadence behind the plan. Financial models, capital structure, funding roadmaps, operating rhythm, and the reporting that tells you early when something is off.',
    points: ['Financial models & forecasting', 'Capital raising roadmap', 'Operating cadence & reporting'],
  },
];

const AUDIENCE = [
  'Founders of early-stage and growing startups',
  'Owner-operators of established small and mid-sized businesses',
  'MSP and MSSP owners planning growth or an exit',
  'Developers and builders scaling their project pipeline',
];

const FORMATS = [
  ['Strategy session', 'A focused engagement on one decision or problem.'],
  ['Ongoing mentoring', 'A regular cadence with the founder or owner.'],
  ['Advisory seat', 'A board or advisory role alongside the leadership team.'],
];

export default function Advisory({ onEnquire }: AdvisoryProps) {
  return (
    <section
      className="bg-white py-20 md:py-32 border-b border-black/5"
      id="advisory"
      aria-labelledby="advisory-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl border-b border-[#1a3929]/12 pb-10 mb-14 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]">
              Advisory & Mentoring
            </span>
          </div>
          <h2
            id="advisory-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#1a3929] mb-6 leading-[1.14]"
          >
            Strategy, Growth, and Planning — From Operators.
          </h2>
          <p className="font-sans text-base md:text-lg text-neutral-700 leading-[1.8] mb-4">
            We mentor and consult with business owners and startup founders on the decisions that
            actually move a company: where to focus, how to grow it profitably, and how to plan for
            what comes next.
          </p>
          <p className="font-sans text-sm md:text-base text-neutral-600 leading-[1.8]">
            This is not a slide deck and an invoice. We have built, bought, financed, and scaled
            businesses ourselves, and we work the same way we invest — hands-on, with straight talk
            and real numbers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col rounded-2xl border border-[#1a3929]/10 bg-[#faf8f2] p-7 md:p-8 transition-all duration-500 hover:border-[#c4a25a]/45 hover:shadow-[0_18px_48px_-24px_rgba(26,57,41,0.25)]"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1a3929] text-[#c4a25a] transition-colors duration-500 group-hover:bg-[#c4a25a] group-hover:text-[#1a3929]">
                  <pillar.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-4xl leading-none text-[#1a3929]/15 transition-colors duration-500 group-hover:text-[#c4a25a]/55">
                  {pillar.number}
                </span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-[#1a3929] mb-4">
                {pillar.title}
              </h3>
              <p className="font-sans text-sm leading-[1.8] text-neutral-600 flex-1">{pillar.body}</p>

              <ul className="mt-6 space-y-2.5 border-t border-[#1a3929]/10 pt-5">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4a25a]"
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[13px] leading-[1.6] text-[#1a3929]/80">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 md:mt-10 overflow-hidden rounded-2xl border border-[#1a3929]/8 bg-[#1a3929] text-white"
        >
          <div className="h-[2px] bg-gradient-to-r from-[#1a3929] via-[#c4a25a] to-[#1a3929]" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 p-6 sm:p-8 md:p-12">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#c4a25a] mb-6">
                Who We Work With
              </p>
              <ul className="space-y-3.5">
                {AUDIENCE.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ArrowRight
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#c4a25a]"
                      aria-hidden="true"
                    />
                    <span className="font-serif text-sm md:text-base leading-relaxed text-white/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-l lg:border-white/10 lg:pl-10">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#c4a25a] mb-6">
                How Engagements Work
              </p>
              <dl className="space-y-5">
                {FORMATS.map(([title, body]) => (
                  <div key={title}>
                    <dt className="font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                      {title}
                    </dt>
                    <dd className="mt-1.5 font-serif text-sm leading-relaxed text-white/80">
                      {body}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                onClick={onEnquire}
                className="rounded-full relative overflow-hidden mt-9 w-full px-6 py-4 bg-[#c4a25a] text-[#0e2116] font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.99] cursor-pointer group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
                  Book a Conversation <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="absolute inset-0 bg-[#0e2116] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
