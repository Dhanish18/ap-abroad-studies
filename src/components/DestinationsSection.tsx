import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { DESTINATIONS, type Destination, type Region } from '../data/studyData';
import LandmarkScene from './illustrations/LandmarkScenes';

interface DestinationsSectionProps {
  activeRegion: Region;
  onRegionChange: (region: Region) => void;
  highlightedDestId: string | null;
  onExploreDestination: (dest: Destination) => void;
}

const REGIONS: Region[] = ['Popular', 'Europe', 'North America', 'Asia-Pacific'];

/**
 * Interactive 3D perspective mouse-tilt destination card matching Reference Image #3.
 */
function DestinationTiltCard({
  dest,
  featured,
  highlighted,
  onExplore,
}: {
  dest: Destination;
  featured: boolean;
  highlighted: boolean;
  onExplore: (dest: Destination) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const isGoldBorder = featured || highlighted;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onClick={() => onExplore(dest)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExplore(dest);
          }
        }}
        className={`focus-ring group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 transition-transform duration-150 sm:p-6 ${
          isGoldBorder ? 'glass-panel-gold' : 'glass-panel hover:border-[#e8c872]/40'
        }`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic cursor specular gold sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(232,200,114,0.14), transparent 72%)`,
          }}
        />

        {/* Quiet top line metadata (Zero-Pill discipline) */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold tracking-wider text-[#e8c872]">{dest.country}</span>
          <span className="tabular-nums text-[#a8bcd6]">{dest.rankLabel}</span>
        </div>

        {/* Isometric Landmark 3D Diorama */}
        <div className="relative z-10 my-3 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          <LandmarkScene destinationId={dest.id} className="h-44 w-full" />
        </div>

        {/* Destination Title & Unboxed Quantitative Proof */}
        <div className="relative z-10 mt-auto">
          <h3 className="font-display text-2xl font-semibold text-[#f4f7fc]">
            {dest.city}, {dest.country === 'United Kingdom' ? 'UK' : dest.country === 'United States' ? 'USA' : dest.country}
          </h3>

          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#b5c7df] tabular-nums">
            <span>{dest.visaRate}</span>
            <span aria-hidden="true" className="text-[#e8c872]/60">
              ·
            </span>
            <span>{dest.courseCount}</span>
            <span aria-hidden="true" className="text-[#e8c872]/60">
              ·
            </span>
            <span>{dest.postStudyVisa}</span>
          </p>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#9fb5d3]">
            {dest.tagline}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExplore(dest);
            }}
            className="btn-gold focus-ring mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            Explore Programs
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function DestinationsSection({
  activeRegion,
  onRegionChange,
  highlightedDestId,
  onExploreDestination,
}: DestinationsSectionProps) {
  const [page, setPage] = useState(0);

  const filtered = DESTINATIONS.filter((d) =>
    activeRegion === 'Popular' ? true : d.regions.includes(activeRegion),
  );

  // Order Popular so UK, France, USA match Reference Image #3 on page 0
  const ordered =
    activeRegion === 'Popular'
      ? filtered
      : filtered;

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(ordered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visibleDestinations = ordered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleFilterClick = (region: Region) => {
    onRegionChange(region);
    setPage(0);
  };

  return (
    <section
      id="destinations"
      className="bg-navy-hero relative overflow-hidden border-t border-[#a8c8f0]/12 py-20 sm:py-24 lg:py-28"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Reference Image #3 */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-sm font-medium text-[#e8c872]">Choose your future</p>
          <h2
            className="font-display mt-2 text-[#f4f7fc] leading-tight"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', textWrap: 'balance' }}
          >
            Study Abroad Destinations
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-[#b2c4de] sm:text-base">
            Discover world-class education, vibrant cultures, and post-study work pathways across
            our global student hubs.
          </p>
        </motion.div>

        {/* Filter Bar & Adjacent Proof Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Interactive Region Filter Buttons (allowed segmented control) */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#a8c8f0]/18 bg-[#0e2345]/80 p-1"
            role="tablist"
            aria-label="Filter study destinations by region"
          >
            {REGIONS.map((region) => {
              const active = region === activeRegion;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterClick(region)}
                  className={`focus-ring cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#e8c872] text-[#0b1930] font-semibold shadow-sm'
                      : 'text-[#b7c7df] hover:text-[#f4f7fc]'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          {/* Unboxed rating metadata (Zero-Pill discipline) */}
          <div className="flex items-center gap-3 text-xs text-[#b5c7df] sm:text-sm tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#f0d388]">
              <Star className="h-4 w-4 fill-current" />
              4.9/5 Student Rating
            </span>
            <span aria-hidden="true" className="text-[#a8c8f0]/35">
              ·
            </span>
            <span>250k+ Global Alumni</span>
          </div>
        </div>

        {/* 3-Column Isometric Landmark Tilt Cards */}
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          <AnimatePresence mode="popLayout">
            {visibleDestinations.map((dest, idx) => (
              <DestinationTiltCard
                key={dest.id}
                dest={dest}
                featured={idx === 1 && activeRegion === 'Popular' && safePage === 0}
                highlighted={dest.id === highlightedDestId}
                onExplore={onExploreDestination}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Carousel Dot Pagination & Arrows (matching Reference Image #3) */}
        <div className="mt-10 flex flex-col items-center gap-5">
          {totalPages > 1 && (
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#a8c8f0]/25 bg-[#122b52]/75 text-[#d4e0f0] transition-colors hover:border-[#e8c872]/60 hover:text-[#f0d388]"
                aria-label="Previous destinations"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPage(idx)}
                    aria-label={`View destination page ${idx + 1}`}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                      idx === safePage
                        ? 'w-7 bg-[#e8c872]'
                        : 'w-2.5 bg-[#5f7ba3]/55 hover:bg-[#9bb6d9]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#a8c8f0]/25 bg-[#122b52]/75 text-[#d4e0f0] transition-colors hover:border-[#e8c872]/60 hover:text-[#f0d388]"
                aria-label="Next destinations"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => handleFilterClick('Popular')}
            className="focus-ring inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#e8c872] transition-colors hover:text-[#f9efc9]"
          >
            Browse All {DESTINATIONS.length} Featured Study Hubs
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
