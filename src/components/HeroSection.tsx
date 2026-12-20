import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DEGREE_OPTIONS, DESTINATIONS, type DegreeLevel } from '../data/studyData';
import HeroGlobe3D from './three/HeroGlobe3D';

interface HeroSectionProps {
  onStartJourney: () => void;
  onWatchVideo: () => void;
  onSearchUniversity: (destinationId: string, degree: DegreeLevel) => void;
}

export default function HeroSection({
  onStartJourney,
  onWatchVideo,
  onSearchUniversity,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedDest, setSelectedDest] = useState<string>('uk');
  const [selectedDegree, setSelectedDegree] = useState<DegreeLevel>("Master's");
  const [globeScroll, setGlobeScroll] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Drive subtle 3D globe rotation & parallax from page scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setGlobeScroll(latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const textY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchUniversity(selectedDest, selectedDegree);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="bg-navy-hero relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle blueprint grid overlay matching Reference Images 1 & 3 */}
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-75" />

      {/* Warm atmospheric gold light leaks */}
      <div
        className="pointer-events-none absolute right-[8%] top-[18%] h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(232,200,114,0.42), transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Narrative Column */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-6"
          >
            <h1
              className="font-display max-w-xl text-[#f7f9fc] leading-[1.08] tracking-[-0.015em]"
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 4.1rem)',
                textWrap: 'balance',
              }}
            >
              Your Global Academic Journey,{' '}
              <span className="text-gold-gradient">Simplified</span>
            </h1>

            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#bdd0e8] sm:text-[17px]">
              Expert student consultation, tailored university placement, and seamless visa
              processing with a dedicated pathway to top world universities across 24 study
              destinations.
            </p>

            {/* Primary & Secondary CTAs matching Ref 1 & Ref 4 */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartJourney}
                className="btn-gold focus-ring inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold sm:text-[15px]"
              >
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onWatchVideo}
                className="focus-ring inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-[#a8c8f0]/30 bg-[#18335c]/70 px-5 py-3 text-sm font-medium text-[#eaf1fa] transition-colors hover:border-[#e8c872]/55 hover:text-[#f7e8b3]"
              >
                <Play className="h-4 w-4 fill-current text-[#e8c872]" />
                Watch How It Works
              </button>
            </div>

            {/* Clean unboxed proof row with vertical hairline separators */}
            <div className="mt-10 grid max-w-md grid-cols-3 divide-x divide-[#a8c8f0]/20 border-t border-[#a8c8f0]/16 pt-6">
              <div className="pr-4">
                <p className="tabular-nums text-2xl font-bold text-[#f0d388] sm:text-[26px]">99.4%</p>
                <p className="mt-0.5 text-xs text-[#9cb3d2]">Visa Success</p>
              </div>
              <div className="px-4">
                <p className="tabular-nums text-2xl font-bold text-[#f4f7fc] sm:text-[26px]">700+</p>
                <p className="mt-0.5 text-xs text-[#9cb3d2]">Partner Universities</p>
              </div>
              <div className="pl-4">
                <p className="tabular-nums text-2xl font-bold text-[#f4f7fc] sm:text-[26px]">12k+</p>
                <p className="mt-0.5 text-xs text-[#9cb3d2]">Students Guided</p>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive 3D Globe Showcase (Ref #4) */}
          <div className="relative lg:col-span-6">
            <HeroGlobe3D scrollProgress={globeScroll} />

            {/* Clean peripheral anchors matching Ref #4 (solid translucent, zero backdrop-blur over WebGL) */}
            <div className="gl-overlay-card pointer-events-none absolute top-[12%] left-[2%] hidden rounded-xl px-4 py-2.5 sm:block">
              <p className="tabular-nums text-lg font-bold text-[#f0d388]">98%</p>
              <p className="text-[11px] text-[#b7c7df]">Visa Approval Rate</p>
            </div>

            <div className="gl-overlay-card pointer-events-none absolute top-[16%] right-[1%] hidden rounded-xl px-4 py-2.5 sm:block">
              <p className="tabular-nums text-lg font-bold text-[#f4f7fc]">700+</p>
              <p className="text-[11px] text-[#b7c7df]">Partner Universities</p>
            </div>

            <div className="gl-overlay-card pointer-events-none absolute right-[2%] bottom-[12%] hidden rounded-xl px-4 py-2.5 sm:block">
              <p className="text-[11px] text-[#9eb4d1]">Top Study Destinations</p>
              <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#f0d388]">
                UK · US · FR · AU · CA
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Dream University Finder Bar (Ref #4) */}
        <motion.form
          onSubmit={handleSearchSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel mt-10 grid items-center gap-4 rounded-2xl p-4 sm:mt-12 lg:grid-cols-12 lg:gap-5 lg:px-6 lg:py-4"
        >
          <div className="lg:col-span-3 lg:border-r lg:border-[#a8c8f0]/18 lg:pr-5">
            <p className="font-display text-lg font-semibold text-[#f4f7fc]">
              Find Your Dream University
            </p>
            <p className="text-xs text-[#9cb3d2]">Filter partner campuses &amp; tracks</p>
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="finder-destination" className="block text-[11px] font-medium text-[#9eb4d1]">
              Destination
            </label>
            <select
              id="finder-destination"
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="focus-ring mt-1 w-full cursor-pointer rounded-xl border border-[#a8c8f0]/22 bg-[#0d2040]/90 px-3.5 py-2.5 text-sm text-[#f4f7fc]"
            >
              {DESTINATIONS.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.country} ({dest.city})
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="finder-degree" className="block text-[11px] font-medium text-[#9eb4d1]">
              Degree Level
            </label>
            <select
              id="finder-degree"
              value={selectedDegree}
              onChange={(e) => setSelectedDegree(e.target.value as DegreeLevel)}
              className="focus-ring mt-1 w-full cursor-pointer rounded-xl border border-[#a8c8f0]/22 bg-[#0d2040]/90 px-3.5 py-2.5 text-sm text-[#f4f7fc]"
            >
              {DEGREE_OPTIONS.map((deg) => (
                <option key={deg} value={deg}>
                  {deg}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 lg:pt-4">
            <button
              type="submit"
              className="btn-gold focus-ring inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
