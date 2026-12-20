import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Phone,
  Star,
  Trash2,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  DEGREE_OPTIONS,
  DESTINATIONS,
  INTAKE_OPTIONS,
  type ConsultationBooking,
  type DegreeLevel,
} from '../data/studyData';
import Compass3D from './three/Compass3D';

interface ConsultationSectionProps {
  selectedDestinationId: string;
  selectedDegree: DegreeLevel;
  onDestinationChange: (id: string) => void;
  onDegreeChange: (degree: DegreeLevel) => void;
  bookings: ConsultationBooking[];
  onSaveBooking: (booking: ConsultationBooking) => void;
  onDeleteBooking: (id: string) => void;
}

const COMPASS_QUICK_PICKS = ['uk', 'france', 'usa', 'australia', 'japan'];

export default function ConsultationSection({
  selectedDestinationId,
  selectedDegree,
  onDestinationChange,
  onDegreeChange,
  bookings,
  onSaveBooking,
  onDeleteBooking,
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [intake, setIntake] = useState(INTAKE_OPTIONS[0]);
  const [dateTime, setDateTime] = useState('2027-01-18T14:30');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedBooking, setSubmittedBooking] = useState<ConsultationBooking | null>(null);
  const [showSavedList, setShowSavedList] = useState(false);

  const activeDest = useMemo(
    () => DESTINATIONS.find((d) => d.id === selectedDestinationId) ?? DESTINATIONS[0],
    [selectedDestinationId],
  );

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!dateTime) {
      next.dateTime = 'Please pick a preferred date and time.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const booking: ConsultationBooking = {
      id: `AP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      destination: activeDest.country,
      degree: selectedDegree,
      intake,
      dateTime,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };
    onSaveBooking(booking);
    setSubmittedBooking(booking);
    setFullName('');
    setEmail('');
    setNotes('');
    setErrors({});
  };

  return (
    <section
      id="consultation"
      className="bg-navy-hero relative overflow-hidden border-t border-[#a8c8f0]/12 py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle stylized world map contours & flight arcs matching Reference Image #2 */}
      <svg
        viewBox="0 0 1200 600"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="rgba(68, 108, 168, 0.28)" stroke="rgba(162, 198, 242, 0.22)" strokeWidth="1">
          {/* North America */}
          <path d="M105,120 L215,90 L285,125 L315,175 L255,220 L215,275 L165,250 L135,190 Z" />
          {/* South America */}
          <path d="M245,305 L315,325 L345,405 L300,495 L260,460 L235,380 Z" />
          {/* Europe */}
          <path d="M510,120 L615,105 L665,145 L620,195 L535,185 L505,155 Z" />
          {/* Africa */}
          <path d="M525,215 L630,220 L680,295 L640,425 L575,415 L520,320 Z" />
          {/* Asia */}
          <path d="M675,115 L885,105 L1015,155 L975,265 L865,295 L745,275 L675,215 Z" />
          {/* Australia */}
          <path d="M895,365 L1015,355 L1045,425 L955,445 L895,415 Z" />
        </g>

        {/* Golden geodesic arcs */}
        <g fill="none" stroke="rgba(232, 200, 114, 0.4)" strokeWidth="1.4" strokeDasharray="5 5">
          <path d="M270,175 Q410,65 555,155" />
          <path d="M555,155 Q765,75 945,210" />
          <path d="M585,165 Q785,245 965,390" />
        </g>
        <g fill="#f0d388">
          <circle cx="270" cy="175" r="3.5" />
          <circle cx="555" cy="155" r="3.5" />
          <circle cx="945" cy="210" r="3.5" />
          <circle cx="965" cy="390" r="3.5" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Real Interactive 3D Golden Compass (Ref #2) */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <Compass3D targetBearingDeg={activeDest.compassBearingDeg} />

            {/* Interactive Destination Bearing Selector */}
            <div className="mt-2 w-full max-w-md text-center">
              <p className="text-xs text-[#9eb4d1]">
                Needle heading:{' '}
                <span className="font-semibold text-[#f0d388] tabular-nums">
                  {activeDest.city}, {activeDest.country} ({activeDest.compassBearingDeg}°)
                </span>
              </p>

              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {COMPASS_QUICK_PICKS.map((id) => {
                  const dest = DESTINATIONS.find((d) => d.id === id);
                  if (!dest) return null;
                  const active = dest.id === activeDest.id;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => onDestinationChange(dest.id)}
                      className={`focus-ring cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#e8c872] text-[#0b1930] font-semibold'
                          : 'border border-[#a8c8f0]/20 bg-[#132b50]/75 text-[#b7c7df] hover:border-[#e8c872]/45 hover:text-[#f4f7fc]'
                      }`}
                    >
                      {dest.city}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Consultation Booking Card (Ref #2) */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="glass-panel mx-auto w-full max-w-lg rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#e8c872]">
                  <Compass className="h-4 w-4" />
                  Book a consultation
                </span>
                {bookings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowSavedList((v) => !v)}
                    className="focus-ring cursor-pointer text-xs font-medium text-[#b7c7df] underline-offset-4 hover:text-[#f0d388] hover:underline"
                  >
                    {showSavedList ? 'New Booking' : `Saved (${bookings.length})`}
                  </button>
                )}
              </div>

              <h2 className="font-display mt-2.5 text-3xl font-semibold leading-tight text-[#f4f7fc] sm:text-[34px]">
                Chart Your <span className="text-gold-gradient">Global Journey</span>
              </h2>
              <p className="mt-1.5 text-sm text-[#b2c4de]">
                Speak with our international education advisors today.
              </p>

              <AnimatePresence mode="wait">
                {showSavedList ? (
                  <motion.div
                    key="saved-list"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-6 space-y-3"
                  >
                    {bookings.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-[#a8c8f0]/20 bg-[#0d2040]/85 p-3.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#f4f7fc]">
                            {item.destination} · {item.degree}
                          </p>
                          <p className="mt-0.5 text-xs text-[#a8bcd6]">
                            {item.fullName} · {item.intake}
                          </p>
                          <p className="mt-1 tabular-nums text-xs text-[#e8c872]">
                            Ref {item.id} · {item.dateTime.replace('T', ' ')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteBooking(item.id)}
                          aria-label={`Remove consultation ${item.id}`}
                          className="focus-ring cursor-pointer rounded-lg p-1.5 text-[#8ea3c2] transition-colors hover:bg-[#1a345c] hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                ) : submittedBooking ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-[#e8c872]/45 bg-[#10264a]/85 p-5"
                  >
                    <div className="flex items-center gap-2.5 text-[#f0d388]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <p className="text-sm font-semibold">Consultation Request Confirmed</p>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#d4e0f0]">
                      Thank you, <span className="font-semibold text-[#f4f7fc]">{submittedBooking.fullName}</span>.
                      Your advisor session for{' '}
                      <span className="font-semibold text-[#f0d388]">
                        {submittedBooking.destination} ({submittedBooking.degree})
                      </span>{' '}
                      is scheduled for{' '}
                      <span className="tabular-nums font-medium">
                        {submittedBooking.dateTime.replace('T', ' at ')}
                      </span>
                      .
                    </p>
                    <p className="mt-3 tabular-nums text-xs text-[#9cb3d2]">
                      Reference ID: {submittedBooking.id} · Confirmation sent to {submittedBooking.email}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedBooking(null)}
                      className="btn-gold focus-ring mt-5 w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold"
                    >
                      Book Another Session
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="consult-name" className="block text-xs font-medium text-[#b7c7df]">
                          Full Name
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rohan Mehta"
                          className="focus-ring mt-1 w-full rounded-xl border border-[#a8c8f0]/24 bg-[#1a3357]/72 px-3.5 py-2.5 text-sm text-[#f4f7fc] placeholder-[#7e95b5]"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-rose-300">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="consult-email" className="block text-xs font-medium text-[#b7c7df]">
                          Email Address
                        </label>
                        <input
                          id="consult-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="focus-ring mt-1 w-full rounded-xl border border-[#a8c8f0]/24 bg-[#1a3357]/72 px-3.5 py-2.5 text-sm text-[#f4f7fc] placeholder-[#7e95b5]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="consult-dest" className="block text-xs font-medium text-[#b7c7df]">
                          Destination Country
                        </label>
                        <select
                          id="consult-dest"
                          value={selectedDestinationId}
                          onChange={(e) => onDestinationChange(e.target.value)}
                          className="focus-ring mt-1 w-full cursor-pointer rounded-xl border border-[#a8c8f0]/24 bg-[#12294b] px-3.5 py-2.5 text-sm text-[#f4f7fc]"
                        >
                          {DESTINATIONS.map((dest) => (
                            <option key={dest.id} value={dest.id}>
                              {dest.country}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="consult-degree" className="block text-xs font-medium text-[#b7c7df]">
                          Target Degree
                        </label>
                        <select
                          id="consult-degree"
                          value={selectedDegree}
                          onChange={(e) => onDegreeChange(e.target.value as DegreeLevel)}
                          className="focus-ring mt-1 w-full cursor-pointer rounded-xl border border-[#a8c8f0]/24 bg-[#12294b] px-3.5 py-2.5 text-sm text-[#f4f7fc]"
                        >
                          {DEGREE_OPTIONS.map((deg) => (
                            <option key={deg} value={deg}>
                              {deg}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="consult-intake" className="block text-xs font-medium text-[#b7c7df]">
                          Preferred Intake
                        </label>
                        <select
                          id="consult-intake"
                          value={intake}
                          onChange={(e) => setIntake(e.target.value)}
                          className="focus-ring mt-1 w-full cursor-pointer rounded-xl border border-[#a8c8f0]/24 bg-[#12294b] px-3.5 py-2.5 text-sm text-[#f4f7fc]"
                        >
                          {INTAKE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="consult-date" className="block text-xs font-medium text-[#b7c7df]">
                          Date &amp; Time
                        </label>
                        <div className="relative mt-1">
                          <input
                            id="consult-date"
                            type="datetime-local"
                            value={dateTime}
                            onChange={(e) => setDateTime(e.target.value)}
                            className="focus-ring w-full rounded-xl border border-[#a8c8f0]/24 bg-[#12294b] px-3.5 py-2.5 text-sm text-[#f4f7fc] [color-scheme:dark]"
                          />
                          <Calendar className="pointer-events-none absolute right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#a8bcd6]" />
                        </div>
                        {errors.dateTime && (
                          <p className="mt-1 text-xs text-rose-300">{errors.dateTime}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="consult-notes" className="block text-xs font-medium text-[#b7c7df]">
                        Academic Goals (Optional)
                      </label>
                      <input
                        id="consult-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Scholarship funding, Computer Science, IELTS pending"
                        className="focus-ring mt-1 w-full rounded-xl border border-[#a8c8f0]/24 bg-[#1a3357]/72 px-3.5 py-2.5 text-sm text-[#f4f7fc] placeholder-[#7e95b5]"
                      />
                    </div>

                    {/* Signature Reference Image #2 Royal-Blue-to-Gold Gradient Button */}
                    <button
                      type="submit"
                      className="btn-consultation-gradient focus-ring inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-[15px]"
                    >
                      Schedule Consultation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Bottom social proof strip matching Reference Image #2 */}
              <div className="mt-6 flex items-center gap-3.5 border-t border-[#a8c8f0]/16 pt-5">
                <div className="flex -space-x-2">
                  {['AP', 'LM', 'MZ'].map((init, i) => (
                    <span
                      key={init}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0e2242] text-[11px] font-semibold text-[#0b1930]"
                      style={{
                        background:
                          i === 0 ? '#f0d388' : i === 1 ? '#bcd3f2' : '#d8b664',
                      }}
                    >
                      {init}
                    </span>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-[#d4e0f0]">
                    Over 10,000+ students guided worldwide
                  </p>
                  <div className="mt-0.5 flex items-center gap-0.5 text-[#f0d388]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#9fb5d3]">
              <Phone className="h-3.5 w-3.5 text-[#e8c872]" />
              Need immediate help? Call{' '}
              <span className="font-semibold text-[#f0d388]">+1 (800) 555-0194</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
