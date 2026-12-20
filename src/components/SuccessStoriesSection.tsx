import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { DEGREE_OPTIONS, DESTINATIONS, STUDENT_STORIES, type DegreeLevel } from '../data/studyData';

interface SuccessStoriesSectionProps {
  onPrefillConsultation: (destinationId: string, degree: DegreeLevel) => void;
}

export default function SuccessStoriesSection({ onPrefillConsultation }: SuccessStoriesSectionProps) {
  const [estimatorDest, setEstimatorDest] = useState('uk');
  const [estimatorDegree, setEstimatorDegree] = useState<DegreeLevel>("Master's");

  const selectedDest = DESTINATIONS.find((d) => d.id === estimatorDest) ?? DESTINATIONS[0];

  return (
    <section
      id="stories"
      className="bg-navy-section-alt relative overflow-hidden border-t border-[#a8c8f0]/12 py-20 sm:py-24 lg:py-28"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#e8c872]">Success stories</p>
            <h2
              className="font-display mt-2 max-w-xl text-[#f4f7fc] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Scholars Placed Worldwide
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#b2c4de]">
            Verified admission and visa outcomes from recent AP Abroad Studies cohorts across Europe,
            North America, and Asia-Pacific.
          </p>
        </div>

        {/* Attributable Testimonial Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STUDENT_STORIES.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#e8c872]">{story.outcome}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#dce6f4]">
                  “{story.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#a8c8f0]/14 pt-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8c872]/45 bg-[#122b52] text-xs font-semibold text-[#f0d388]">
                  {story.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#f4f7fc]">{story.name}</p>
                  <p className="truncate text-xs text-[#9eb4d1]">
                    {story.university} · {story.year}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Interactive Tuition & Visa Readiness Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-gold mt-14 rounded-2xl p-6 sm:p-8"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#e8c872]">
                <GraduationCap className="h-4 w-4" />
                Quick benchmark
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#f4f7fc]">
                Estimate Tuition &amp; Visa Terms
              </h3>
              <p className="mt-1.5 text-sm text-[#b2c4de]">
                Compare typical annual fees, scholarship ceilings, and post-study work rights.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <select
                  aria-label="Estimator destination"
                  value={estimatorDest}
                  onChange={(e) => setEstimatorDest(e.target.value)}
                  className="focus-ring cursor-pointer rounded-xl border border-[#a8c8f0]/24 bg-[#0d2040] px-3 py-2 text-xs text-[#f4f7fc] sm:text-sm"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.country}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Estimator degree"
                  value={estimatorDegree}
                  onChange={(e) => setEstimatorDegree(e.target.value as DegreeLevel)}
                  className="focus-ring cursor-pointer rounded-xl border border-[#a8c8f0]/24 bg-[#0d2040] px-3 py-2 text-xs text-[#f4f7fc] sm:text-sm"
                >
                  {DEGREE_OPTIONS.map((deg) => (
                    <option key={deg} value={deg}>
                      {deg}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:border-x lg:border-[#a8c8f0]/16 lg:px-6">
              <div>
                <p className="text-xs text-[#9cb3d2]">Annual Tuition ({estimatorDegree})</p>
                <p className="tabular-nums mt-1 text-base font-semibold text-[#f4f7fc]">
                  {selectedDest.avgTuition}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9cb3d2]">Scholarship Potential</p>
                <p className="mt-1 text-base font-semibold text-[#f0d388]">
                  {selectedDest.scholarshipCap}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9cb3d2]">Language &amp; Stay-Back</p>
                <p className="mt-1 text-sm font-medium text-[#dce6f4]">
                  {selectedDest.englishReq} · {selectedDest.postStudyVisa}
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={() => onPrefillConsultation(estimatorDest, estimatorDegree)}
                className="btn-gold focus-ring inline-flex w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Plan This Path
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
