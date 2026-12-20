import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, GraduationCap, MapPin, X } from 'lucide-react';
import { useState } from 'react';
import { PATHWAY_STEPS, type Destination } from '../data/studyData';
import LandmarkScene from './illustrations/LandmarkScenes';

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
  onBookForDestination: (destId: string) => void;
}

export function DestinationModal({
  destination,
  onClose,
  onBookForDestination,
}: DestinationModalProps) {
  return (
    <AnimatePresence>
      {destination && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061022]/82 p-4"
          style={{ backdropFilter: 'blur(8px)' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${destination.country} study abroad guide`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-gold relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination details"
              className="focus-ring absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#a8c8f0]/22 bg-[#122b52]/85 text-[#d4e0f0] transition-colors hover:border-[#e8c872]/55 hover:text-[#f0d388]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid items-center gap-6 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <LandmarkScene destinationId={destination.id} className="h-44 w-full" />
              </div>

              <div className="sm:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#e8c872]">
                  {destination.country} · {destination.rankLabel}
                </p>
                <h3 className="font-display mt-1 text-3xl font-semibold text-[#f4f7fc]">
                  Study in {destination.city}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#bdd0e8]">
                  {destination.overview}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#d4e0f0] tabular-nums">
                  <span>{destination.visaRate}</span>
                  <span className="text-[#e8c872]/60">·</span>
                  <span>{destination.postStudyVisa}</span>
                  <span className="text-[#e8c872]/60">·</span>
                  <span>{destination.englishReq}</span>
                </div>
              </div>
            </div>

            {/* Key Numbers Strip */}
            <div className="mt-6 grid gap-3 border-y border-[#a8c8f0]/16 py-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#9cb3d2]">Estimated Annual Tuition</p>
                <p className="tabular-nums mt-0.5 text-sm font-semibold text-[#f4f7fc]">
                  {destination.avgTuition}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9cb3d2]">Scholarship Highlights</p>
                <p className="mt-0.5 text-sm font-semibold text-[#f0d388]">
                  {destination.scholarshipCap}
                </p>
              </div>
            </div>

            {/* Top Partner Universities */}
            <div className="mt-6">
              <p className="text-xs font-medium text-[#9eb4d1]">Featured partner universities</p>
              <div className="mt-3 space-y-3">
                {destination.universities.map((uni) => (
                  <div
                    key={uni.name}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-[#a8c8f0]/18 bg-[#0d2040]/80 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-[#e8c872]" />
                        <h4 className="text-sm font-semibold text-[#f4f7fc]">{uni.name}</h4>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9eb4d1]">
                        <MapPin className="h-3 w-3" />
                        {uni.city} · {uni.worldRank} · Intakes: {uni.intakeMonths}
                      </p>
                      <p className="mt-1 text-xs text-[#c5d5ea]">
                        {uni.flagshipPrograms.join(' · ')}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="tabular-nums text-sm font-semibold text-[#f0d388]">
                        {uni.tuitionRange}
                      </p>
                      <p className="text-[11px] text-[#8ea3c2]">per year (est.)</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="focus-ring cursor-pointer rounded-xl border border-[#a8c8f0]/26 px-5 py-2.5 text-sm font-medium text-[#d4e0f0] transition-colors hover:text-[#f4f7fc]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onBookForDestination(destination.id)}
                className="btn-gold focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold"
              >
                Book Consultation for {destination.country}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface WalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  onStartConsultation: () => void;
}

export function WalkthroughModal({
  open,
  onClose,
  onStartConsultation,
}: WalkthroughModalProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = PATHWAY_STEPS[stepIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061022]/82 p-4"
          style={{ backdropFilter: 'blur(8px)' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="How AP Abroad Studies works walkthrough"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-gold relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close walkthrough"
              className="focus-ring absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#a8c8f0]/22 bg-[#122b52]/85 text-[#d4e0f0] transition-colors hover:border-[#e8c872]/55 hover:text-[#f0d388]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-semibold text-[#e8c872]">Process overview</p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-[#f4f7fc] sm:text-3xl">
              From First Call to Departure Gate
            </h3>

            {/* Step Selector Bar */}
            <div className="mt-6 grid grid-cols-4 gap-2">
              {PATHWAY_STEPS.map((step, i) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setStepIdx(i)}
                  className={`focus-ring cursor-pointer rounded-xl border px-3 py-2 text-left transition-colors ${
                    i === stepIdx
                      ? 'border-[#e8c872] bg-[#e8c872]/16 text-[#f9efc9]'
                      : 'border-[#a8c8f0]/16 bg-[#0d2040]/70 text-[#9eb4d1] hover:border-[#e8c872]/40'
                  }`}
                >
                  <span className="tabular-nums block text-xs font-semibold">{step.number}</span>
                  <span className="mt-0.5 block truncate text-[11px]">{step.shortTitle}</span>
                </button>
              ))}
            </div>

            {/* Active Walkthrough Frame */}
            <motion.div
              key={current.number}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-5 rounded-2xl border border-[#a8c8f0]/18 bg-[#0b1c38]/85 p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-display text-xl font-semibold text-[#f4f7fc]">
                  {current.number}. {current.title}
                </h4>
                <span className="tabular-nums shrink-0 text-xs text-[#e8c872]">
                  {current.timeline}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#bdd0e8]">{current.summary}</p>
              <ul className="mt-4 space-y-2">
                {current.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#e6eef8]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e8c872]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  disabled={stepIdx === 0}
                  className="focus-ring cursor-pointer rounded-xl border border-[#a8c8f0]/24 px-4 py-2 text-xs font-medium text-[#d4e0f0] disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.min(PATHWAY_STEPS.length - 1, i + 1))}
                  disabled={stepIdx === PATHWAY_STEPS.length - 1}
                  className="focus-ring cursor-pointer rounded-xl border border-[#a8c8f0]/24 px-4 py-2 text-xs font-medium text-[#d4e0f0] disabled:opacity-40"
                >
                  Next Step
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartConsultation();
                }}
                className="btn-gold focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
