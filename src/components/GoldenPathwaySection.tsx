import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileCheck2, GraduationCap, Luggage, Plane, ShieldCheck } from 'lucide-react';
import { useRef, useState } from 'react';
import { PATHWAY_STEPS } from '../data/studyData';

interface GoldenPathwaySectionProps {
  onStartConsultation: () => void;
}

function MilestoneIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 80 70" className="h-14 w-16" aria-hidden="true">
          <ellipse cx="40" cy="56" rx="28" ry="8" fill="rgba(232,200,114,0.18)" />
          {/* Open book */}
          <path d="M16 44 Q28 40 40 46 Q52 40 64 44 L64 52 Q52 48 40 54 Q28 48 16 52 Z" fill="#1e3c68" stroke="#e8c872" strokeWidth="1.4" />
          <path d="M40 46 L40 54" stroke="#f7e4a8" strokeWidth="1.2" />
          {/* Mini globe */}
          <circle cx="40" cy="27" r="15" fill="#235799" stroke="#f0d388" strokeWidth="1.8" />
          <ellipse cx="40" cy="27" rx="6.5" ry="15" fill="none" stroke="#f5dfa0" strokeWidth="1.1" />
          <path d="M26 27 Q40 22 54 27" fill="none" stroke="#f5dfa0" strokeWidth="1.1" />
          {/* Consultation bubble */}
          <rect x="52" y="10" width="18" height="12" rx="4" fill="#e8c872" />
          <line x1="56" y1="14.5" x2="66" y2="14.5" stroke="#0b1c38" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="56" y1="18.5" x2="63" y2="18.5" stroke="#0b1c38" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 80 70" className="h-14 w-16" aria-hidden="true">
          <ellipse cx="40" cy="56" rx="28" ry="8" fill="rgba(232,200,114,0.18)" />
          {/* Rolled diploma */}
          <rect x="14" y="34" width="46" height="12" rx="6" transform="rotate(-14 37 40)" fill="#f5e6be" stroke="#c79c3a" strokeWidth="1.4" />
          <rect x="34" y="30" width="7" height="18" rx="2" transform="rotate(-14 37 40)" fill="#e8c872" />
          {/* Graduation cap */}
          <polygon points="44,12 66,22 44,32 22,22" fill="#1d3557" stroke="#f0d388" strokeWidth="1.5" />
          <path d="M31 27 L31 35 Q44 42 57 35 L57 27" fill="#162944" stroke="#e8c872" strokeWidth="1.2" />
          <circle cx="44" cy="22" r="2.2" fill="#f7e8b3" />
          <path d="M44 22 L62 30 L62 39" fill="none" stroke="#f0d388" strokeWidth="1.5" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 80 70" className="h-14 w-16" aria-hidden="true">
          <ellipse cx="40" cy="56" rx="28" ry="8" fill="rgba(232,200,114,0.18)" />
          {/* Supporting visa dossier sheets */}
          <rect x="34" y="14" width="30" height="38" rx="3" fill="#dce7f5" opacity="0.92" />
          <line x1="40" y1="24" x2="58" y2="24" stroke="#6d86a8" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="31" x2="54" y2="31" stroke="#6d86a8" strokeWidth="2" strokeLinecap="round" />
          {/* Navy gold-stamped passport */}
          <rect x="18" y="20" width="28" height="36" rx="3.5" fill="#152d52" stroke="#f0d388" strokeWidth="1.6" />
          <circle cx="32" cy="36" r="7" fill="none" stroke="#e8c872" strokeWidth="1.4" />
          <ellipse cx="32" cy="36" rx="3" ry="7" fill="none" stroke="#e8c872" strokeWidth="1" />
          <line x1="25" y1="49" x2="39" y2="49" stroke="#f0d388" strokeWidth="1.6" strokeLinecap="round" />
          {/* Approval seal */}
          <circle cx="57" cy="46" r="8" fill="#e8c872" />
          <path d="M53.5 46 L56 48.5 L61 43.5" fill="none" stroke="#0b1c38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 70" className="h-14 w-16" aria-hidden="true">
          <ellipse cx="40" cy="56" rx="28" ry="8" fill="rgba(232,200,114,0.18)" />
          {/* Gold carry-on suitcase */}
          <rect x="20" y="34" width="24" height="22" rx="4" fill="#d9b254" stroke="#f9efc9" strokeWidth="1.2" />
          <rect x="27" y="28" width="10" height="6" rx="1.5" fill="none" stroke="#f0d388" strokeWidth="1.8" />
          <line x1="27" y1="34" x2="27" y2="56" stroke="#a67e2a" strokeWidth="1.4" />
          <line x1="37" y1="34" x2="37" y2="56" stroke="#a67e2a" strokeWidth="1.4" />
          {/* Ascending jet along golden arc */}
          <path d="M16 42 Q38 14 66 16" fill="none" stroke="#f0d388" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.65" />
          <g transform="translate(52, 16) rotate(-18)">
            <path d="M-12 2 L14 0 L-10 -5 L-6 0 Z" fill="#f7f9fc" />
            <path d="M-3 -1 L3 -9 L6 -1 Z" fill="#e8c872" />
            <path d="M-12 2 L-16 6 L-9 5 Z" fill="#e8c872" />
          </g>
        </svg>
      );
  }
}

export default function GoldenPathwaySection({ onStartConsultation }: GoldenPathwaySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.12, 1]);
  const planeOffset = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const planeX = useTransform(planeOffset, (v) => `${v * 0.16}px`);
  const planeY = useTransform(planeOffset, (v) => `${-v * 0.18}px`);

  const activeStep = PATHWAY_STEPS[activeIndex];
  const stepIcons = [GraduationCap, FileCheck2, ShieldCheck, Luggage];
  const ActiveMetaIcon = stepIcons[activeIndex] ?? Plane;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="bg-navy-section-alt relative overflow-hidden border-t border-[#a8c8f0]/12 py-20 sm:py-24 lg:py-28"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#e8c872]">How it works</p>
            <h2
              className="font-display mt-2 max-w-xl text-[#f4f7fc] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Your Four-Step Golden Pathway
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#b2c4de] sm:text-[15px]">
            Scroll to trace every milestone from initial profile evaluation to boarding your
            flight. Select any station to inspect deliverables.
          </p>
        </div>

        {/* Interactive Scroll-Animated Golden Pathway Layout */}
        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Winding Golden Ribbon + 4 Interactive Stations (Ref #1) */}
          <div className="relative lg:col-span-7">
            {/* Winding Golden SVG Ribbon connecting the 4 stations on desktop */}
            <svg
              viewBox="0 0 680 470"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9c7526" />
                  <stop offset="32%" stopColor="#e8c872" />
                  <stop offset="68%" stopColor="#f9efc9" />
                  <stop offset="100%" stopColor="#d4aa48" />
                </linearGradient>
                <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft shadow track */}
              <path
                d="M 105 395 C 240 395, 195 265, 330 245 C 465 225, 420 115, 575 78"
                stroke="rgba(168, 200, 240, 0.14)"
                strokeWidth="16"
                strokeLinecap="round"
              />

              {/* Scroll-illuminated golden ribbon */}
              <motion.path
                d="M 105 395 C 240 395, 195 265, 330 245 C 465 225, 420 115, 575 78"
                stroke="url(#goldRibbon)"
                strokeWidth="10"
                strokeLinecap="round"
                filter="url(#goldGlow)"
                style={{ pathLength }}
              />
            </svg>

            {/* Staggered isometric-feeling milestone stations */}
            <div className="relative grid gap-4 sm:grid-cols-2 lg:gap-5">
              {PATHWAY_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className={`focus-ring group relative flex cursor-pointer flex-col items-start rounded-2xl p-5 text-left transition-all duration-200 ${
                      isActive ? 'glass-panel-gold' : 'glass-panel hover:border-[#e8c872]/38'
                    } ${idx === 1 ? 'lg:translate-y-8' : ''} ${idx === 2 ? 'lg:-translate-y-2' : ''} ${
                      idx === 3 ? 'lg:translate-y-6' : ''
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <MilestoneIcon index={idx} />
                      <span
                        className={`tabular-nums text-xs font-medium ${
                          isActive ? 'text-[#f0d388]' : 'text-[#8ea3c2]'
                        }`}
                      >
                        {step.timeline}
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="tabular-nums text-sm font-semibold text-[#e8c872]">
                        {step.number}.
                      </span>
                      <h3 className="text-base font-semibold leading-snug text-[#f4f7fc] group-hover:text-[#f7e8b3]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#a8bcd6]">
                      {step.summary}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Milestone Deep-Dive Panel */}
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-gold flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#e8c872]">
                  Step {activeStep.number} · {activeStep.timeline}
                </span>
                <motion.div
                  style={activeIndex === 3 ? { x: planeX, y: planeY } : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e8c872]/35 bg-[#122b52] text-[#f0d388]"
                >
                  <ActiveMetaIcon className="h-5 w-5" />
                </motion.div>
              </div>

              <h3 className="font-display mt-4 text-2xl font-semibold leading-tight text-[#f4f7fc] sm:text-[26px]">
                {activeStep.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#bdd0e8]">
                {activeStep.summary}
              </p>

              <div className="mt-6 border-t border-[#a8c8f0]/16 pt-5">
                <p className="text-xs font-medium text-[#9eb4d1]">Included deliverables</p>
                <ul className="mt-3.5 space-y-3">
                  {activeStep.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#e6eef8]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e8c872]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#a8c8f0]/16 pt-5">
              <div>
                <p className="tabular-nums text-2xl font-bold text-[#f0d388]">
                  {activeStep.metricValue}
                </p>
                <p className="text-xs text-[#9cb3d2]">{activeStep.metricLabel}</p>
              </div>

              <button
                type="button"
                onClick={onStartConsultation}
                className="btn-gold focus-ring inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Begin Step 01
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
