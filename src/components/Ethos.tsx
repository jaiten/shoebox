/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ETHOS_DATA } from '../data';
import SectionLabel from './SectionLabel';
import { EASE, riseIn, riseInAt } from '../motion';

export default function Ethos() {
  const supportPoints = [
    {
      title: 'SKIN IN THE GAME',
      desc: 'We put our own capital into every deal we back, so our incentives are always aligned with yours.',
    },
    {
      title: 'HANDS-ON PARTNERSHIP',
      desc: 'We roll up our sleeves and work directly with the businesses and projects we back, not just write a check.',
    },
    {
      title: 'STRAIGHT TALK',
      desc: 'Honest answers and real numbers, with no corporate spin, exactly how we\'d want to be treated.',
    },
    {
      title: 'REAL RELATIONSHIPS',
      desc: 'We build relationships with developers, business owners, and technology founders to identify opportunities and grow together.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0e2116] text-white overflow-hidden relative" id="philosophy">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(45,90,64,0.35) 0%, transparent 60%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-24 items-start">
          <motion.div
            {...riseIn}
          >
            <SectionLabel tone="dark" className="mb-5 sm:mb-6">
              Our Ethos
            </SectionLabel>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-8 sm:mb-10 md:mb-12 leading-[1.12]">
              Our Investment Philosophy.
            </h2>

            <div className="space-y-7 sm:space-y-8 md:space-y-10">
              {ETHOS_DATA.map((item, index) => (
                <motion.div
                  key={item.id}
                  {...riseInAt(index)}
                  className="flex gap-4 sm:gap-6 group"
                >
                  <div className="figure font-sans font-semibold text-2xl text-[#d4b472] leading-none pt-0.5 min-w-[2.5rem]">
                    {item.number}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold uppercase tracking-[0.18em] sm:tracking-widest text-white mb-2 transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-serif text-white/85 text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 h-[1px] w-10 sm:w-12 bg-[#c4a25a]/45 group-hover:bg-[#c4a25a] transition-colors duration-150 ease-standard" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...riseInAt(1)}
            className="relative rounded-panel p-px bg-gradient-to-br from-[#d4b472]/60 via-white/10 to-[#d4b472]/25 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-[calc(var(--radius-panel)-1px)] bg-white/10">
              {supportPoints.map((item, index) => (
                <div
                  key={item.title}
                  className="group relative flex min-h-[200px] md:min-h-[260px] flex-col bg-[#1a3929] p-6 md:p-8 transition-colors duration-150 ease-standard hover:bg-[#1f4431]"
                >
                  <span className="wipe-rule absolute left-0 top-0 h-px w-full bg-gradient-to-r from-[#d4b472] to-transparent" />
                  <span className="figure font-serif text-5xl md:text-6xl leading-none text-white/15 transition-colors duration-150 ease-standard group-hover:text-[#d4b472]">
                    0{index + 1}
                  </span>
                  <div className="mt-auto pt-8">
                    <h3 className="font-sans text-[13px] sm:text-sm font-bold uppercase tracking-[0.16em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-serif text-sm leading-relaxed text-white/85">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
