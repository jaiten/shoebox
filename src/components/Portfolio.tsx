/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Layers,
  MapPin,
  Rocket,
  Server,
  X,
} from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { Project } from "../types";

interface PortfolioProps {
  onPartnerClick: () => void;
  /** Opens the contact form with a given opportunity type preselected. */
  onSelectOpportunityType: (type: string) => void;
}

const otherInvestments = [
  {
    icon: Server,
    label: "MSP & MSSP",
    title: "Managed service providers",
    body:
      "We acquire and scale managed service and managed security providers with $500K to $1.5M in annual recurring revenue, in Vancouver, Toronto, Miami, New York, and Los Angeles. Once a provider is in the group we invest in its cybersecurity, AI, and IT support capability rather than stripping it back.",
    points: [
      "Majority acquisitions and owner buy-outs",
      "Succession and exit for founder-operators",
      "Add-on acquisitions into existing platforms",
    ],
    type: "MSP/Technology",
    cta: "Sell Your MSP",
  },
  {
    icon: Cpu,
    label: "AI Technologies",
    title: "Applied artificial intelligence",
    body:
      "We back companies putting AI to work inside real operations — automation of document and data workflows, security tooling, and decision support for industries that still run on manual process. We are drawn to defensible products with paying customers over research-stage ideas.",
    points: [
      "Workflow and process automation",
      "AI applied to security and IT operations",
      "Vertical AI with proprietary data",
    ],
    type: "Other Investment",
    cta: "Discuss Your Venture",
  },
  {
    icon: Rocket,
    label: "Startups",
    title: "Early-stage ventures",
    body:
      "Minority and majority investments in early-stage enterprise software, AI platforms, and logistics automation businesses with high barriers to entry. We take an active role — capital alongside hands-on help with strategy, growth, and the next raise.",
    points: [
      "Pre-seed through to Series A",
      "Enterprise software and logistics automation",
      "Active involvement, not passive cheques",
    ],
    type: "Other Investment",
    cta: "Pitch Us",
  },
];

const partnerInterests = [
  "Residential developments",
  "Multi-family projects",
  "Townhome communities",
  "Land subdivision projects",
  "Joint venture partnerships",
  "Strategic real estate investments",
  "Development opportunities in British Columbia",
  "Investment and development opportunities in Florida and the Miami area",
];

export default function Portfolio({
  onPartnerClick,
  onSelectOpportunityType,
}: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="py-20 md:py-32 bg-[#faf8f2]" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 border-b border-[#1a3929]/12 pb-8"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]">
                Current Projects
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#1a3929] mb-4">
              Real Assets. Long-Term Value.
            </h2>
            <p className="font-serif text-sm md:text-base text-neutral-600 leading-relaxed">
              We invest at the ground level alongside experienced developers.
              Our featured assets include a North Delta townhouse community and
              a rural subdivision in Greater Victoria.
            </p>
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {PROJECTS_DATA.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer block"
              >
                <div className="relative rounded-2xl aspect-[16/10] overflow-hidden bg-[#c4a25a]/10 mb-6 shadow-sm border border-[#1a3929]/8">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover brightness-90 saturate-105 group-hover:scale-[1.07] group-hover:brightness-108 group-hover:saturate-125 group-hover:contrast-105 transition-all duration-700 ease-in-out select-none"
                  />
                  <div className="absolute inset-0 bg-[#1a3929]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <span className="px-5 sm:px-8 py-3 sm:py-4 bg-[#c4a25a] text-[#1a3929] font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-widest text-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                      View Asset Details
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#c4a25a] to-[#d4b472] transition-all duration-700 ease-out" />
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <span className="w-3 h-[1px] bg-[#c4a25a]" />
                  <span className="font-sans text-[10px] font-bold text-[#1a3929]/75 uppercase tracking-[0.25em]">
                    {project.location} | {project.category}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-normal text-[#1a3929] tracking-tight group-hover:text-[#2d5a40] transition-colors">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-2 font-serif text-sm text-neutral-700 leading-relaxed">
                    {project.subtitle}
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Beyond real estate: operating companies, AI, and venture positions */}
        <div className="mt-20 md:mt-28" id="investments">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl border-b border-[#1a3929]/12 pb-8 mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]">
                Beyond Real Estate
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#1a3929] mb-4">
              Operating Companies, AI, and Early-Stage Ventures.
            </h3>
            <p className="font-serif text-sm md:text-base text-neutral-600 leading-relaxed">
              Real assets are only part of what we do. We also buy and build managed service
              providers, invest in applied AI, and back startups at the stage where capital and
              hands-on help matter most.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {otherInvestments.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl border border-[#1a3929]/10 bg-white p-7 md:p-8 shadow-sm transition-all duration-500 hover:border-[#c4a25a]/45 hover:shadow-[0_18px_48px_-24px_rgba(26,57,41,0.25)]"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1a3929] text-[#c4a25a] transition-colors duration-500 group-hover:bg-[#c4a25a] group-hover:text-[#1a3929]">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#1a3929]/70">
                    {item.label}
                  </span>
                </div>

                <h4 className="font-serif text-xl md:text-2xl font-normal tracking-tight text-[#1a3929] mb-4">
                  {item.title}
                </h4>
                <p className="font-sans text-sm leading-[1.8] text-neutral-600 flex-1">
                  {item.body}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#1a3929]/10 pt-5">
                  {item.points.map((point) => (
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

                <button
                  onClick={() => onSelectOpportunityType(item.type)}
                  className="mt-7 self-start flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-[#1a3929] transition-all duration-300 hover:gap-4 hover:text-[#c4a25a] cursor-pointer"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 md:mt-12 rounded-2xl border border-dashed border-[#1a3929]/20 p-6 sm:p-8 flex items-center gap-4"
        >
          <div className="p-3 bg-[#f2f0e9] text-[#1a3929] rounded-full flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]/75 block mb-1">
              More Projects &amp; Investments
            </span>
            <p className="font-sans text-lg sm:text-xl font-semibold text-[#1a3929]">
              Coming Soon
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl mt-16 md:mt-20 bg-white border border-[#1a3929]/8 shadow-sm overflow-hidden"
        >
          <div className="h-[2px] bg-gradient-to-r from-[#1a3929] via-[#c4a25a] to-[#1a3929]" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 md:gap-10 p-5 sm:p-6 md:p-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
                <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]">
                  Partner With Shoebox Investments
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#1a3929] mb-5">
                Capital, strategy, and long-term partnership for quality
                projects.
              </h3>
              <p className="font-serif text-neutral-600 leading-relaxed mb-4">
                Shoebox Investments seeks ground-level opportunities in land
                assemblies, townhouses, high-rise residential developments, and
                subdivisions across growing North American markets.
              </p>
              <p className="font-serif text-neutral-600 leading-relaxed">
                We partner with experienced developers, builders, landowners,
                and investors by providing capital, strategic guidance, and
                long-term investment to help move quality projects from concept
                to completion.
              </p>
            </div>

            <div className="bg-[#f2f0e9] border border-[#1a3929]/8 p-5 sm:p-6 md:p-8">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#1a3929] mb-5">
                We Are Interested In
              </p>
              <div className="grid grid-cols-1 gap-3">
                {partnerInterests.map((interest) => (
                  <div key={interest} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-0.5 text-[#c4a25a] flex-shrink-0" />
                    <span className="font-serif text-sm text-neutral-600 leading-relaxed">
                      {interest}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={onPartnerClick}
                className="mt-8 relative overflow-hidden w-full px-5 sm:px-6 py-4 bg-[#1a3929] text-white font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-widest transition-all duration-300 active:scale-[0.99] group cursor-pointer"
              >
                <span className="relative z-10 group-hover:text-[#1a3929] transition-colors duration-300">
                  Have a Project You&apos;d Like to Discuss?
                </span>
                <span className="absolute inset-0 bg-[#c4a25a] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-[#0e2116]/88 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative bg-white text-[#1a3929] max-w-4xl w-full max-h-[94vh] overflow-hidden shadow-2xl z-10 border border-[#1a3929]/8"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1a3929] via-[#c4a25a] to-[#1a3929] z-20" />

                <div className="aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] relative bg-[#0e2116]">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover filter brightness-85 select-none"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 bg-[#1a3929]/80 hover:bg-[#1a3929] text-white transition-all cursor-pointer rounded-full"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 text-white bg-gradient-to-t from-[#0e2116] to-transparent w-full">
                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#c4a25a]/30 backdrop-blur-sm text-[#d4b472] text-[10px] font-sans font-bold tracking-[0.2em] uppercase mb-2">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-sans font-semibold tracking-tight">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.subtitle && (
                      <p className="mt-2 font-serif text-sm md:text-base text-white/90">
                        {selectedProject.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-6 md:p-10 space-y-6 md:space-y-8 overflow-y-auto max-h-[calc(94vh-15rem)] sm:max-h-[calc(94vh-18rem)]">
                  <div>
                    <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#c4a25a] mb-3">
                      Asset Overview
                    </h4>
                    <p className="font-serif text-neutral-600 leading-relaxed text-base md:text-lg">
                      {selectedProject.description}
                    </p>
                  </div>

                  {selectedProject.highlights && (
                    <div>
                      <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#c4a25a] mb-4">
                        Project Highlights
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedProject.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-3 p-3 bg-[#f2f0e9] border border-[#1a3929]/6"
                          >
                            <Check className="w-4 h-4 mt-0.5 text-[#c4a25a] flex-shrink-0" />
                            <span className="font-serif text-sm text-neutral-600 leading-relaxed">
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {(selectedProject.interestTitle ||
                    selectedProject.disclaimer) && (
                    <div className="space-y-4">
                      {selectedProject.interestTitle && (
                        <div className="bg-[#1a3929] text-white p-4 sm:p-6">
                          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#c4a25a] mb-2">
                            {selectedProject.interestTitle}
                          </p>
                          {selectedProject.interestText && (
                            <p className="font-serif text-sm md:text-base text-white/90 leading-relaxed">
                              {selectedProject.interestText}
                            </p>
                          )}
                        </div>
                      )}
                      {selectedProject.disclaimer && (
                        <p className="font-serif text-xs md:text-sm text-neutral-700 leading-relaxed italic">
                          {selectedProject.disclaimer}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#1a3929]/10 pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#f2f0e9] text-[#1a3929] rounded">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-sans text-[10px] text-[#c4a25a] font-bold uppercase tracking-wider">
                          Geography
                        </p>
                        <p className="font-sans text-sm font-semibold text-[#1a3929]">
                          {selectedProject.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#f2f0e9] text-[#1a3929] rounded">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-sans text-[10px] text-[#c4a25a] font-bold uppercase tracking-wider">
                          Sector Specification
                        </p>
                        <p className="font-sans text-sm font-semibold text-[#1a3929]">
                          {selectedProject.category}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="relative overflow-hidden w-full sm:w-auto px-6 py-3 bg-[#1a3929] text-white font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-widest transition-all cursor-pointer group"
                    >
                      <span className="relative z-10 group-hover:text-[#1a3929] transition-colors duration-300">
                        Acknowledge &amp; Return
                      </span>
                      <span className="absolute inset-0 bg-[#c4a25a] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
