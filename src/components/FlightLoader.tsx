import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FlightLoaderProps {
  onComplete: () => void;
  durationMs?: number;
}

const ROUTE_LABELS = ['Departing', 'Connecting UK · FR · USA', 'Preparing Global Campuses', 'Ready for Takeoff'];

/**
 * Computes point and tangent angle (degrees) along a quadratic Bezier curve
 * for smooth aircraft banking and nose alignment.
 */
function sampleQuadBezier(
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
) {
  const mt = 1 - t;
  const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x;
  const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y;
  const dx = 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
  const dy = 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

const P0 = { x: 44, y: 146 };
const P1 = { x: 260, y: 16 };
const P2 = { x: 476, y: 132 };

export default function FlightLoader({ onComplete, durationMs = 2100 }: FlightLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let doneTimer = 0;

    if (prefersReduced) {
      setProgress(1);
      doneTimer = window.setTimeout(() => {
        setVisible(false);
      }, 280);
      return () => clearTimeout(doneTimer);
    }

    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const raw = Math.min(1, (now - start) / durationMs);
      // Smooth ease-in-out takeoff & landing curve
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setProgress(eased);

      if (raw < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        doneTimer = window.setTimeout(() => {
          setVisible(false);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
    };
  }, [durationMs]);

  const handleSkip = () => {
    setVisible(false);
  };

  const plane = sampleQuadBezier(progress, P0, P1, P2);
  const pct = Math.round(progress * 100);
  const statusIndex = Math.min(ROUTE_LABELS.length - 1, Math.floor(progress * ROUTE_LABELS.length));

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="flight-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-navy-hero px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading AP Abroad Studies"
        >
          {/* Architectural blueprint background grid */}
          <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-70" />

          {/* Ambient soft gold radial glow */}
          <div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(232,200,114,0.45), transparent 70%)',
            }}
          />

          {/* Subtle drifting altitude streaks */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[
              { top: '22%', width: 140, delay: 0, duration: 2.2 },
              { top: '38%', width: 95, delay: 0.4, duration: 1.9 },
              { top: '64%', width: 160, delay: 0.2, duration: 2.4 },
              { top: '76%', width: 110, delay: 0.7, duration: 2.1 },
            ].map((streak, i) => (
              <motion.div
                key={i}
                initial={{ x: '110vw', opacity: 0 }}
                animate={{ x: '-30vw', opacity: [0, 0.28, 0] }}
                transition={{
                  duration: streak.duration,
                  delay: streak.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{ top: streak.top, width: streak.width }}
                className="absolute h-px bg-gradient-to-r from-transparent via-[#e8c872]/55 to-transparent"
              />
            ))}
          </div>

          {/* Center Flight Trajectory Scene */}
          <div className="relative z-10 flex w-full max-w-lg flex-col items-center">
            <svg
              viewBox="0 0 520 185"
              className="w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="loaderGoldArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a78130" />
                  <stop offset="50%" stopColor="#f5dfa0" />
                  <stop offset="100%" stopColor="#e8c872" />
                </linearGradient>
                <filter id="loaderGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="nodeGlow">
                  <stop offset="0%" stopColor="#fff3c9" stopOpacity="1" />
                  <stop offset="100%" stopColor="#e8c872" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft horizon curve representing Earth curvature */}
              <path
                d="M 10 172 Q 260 112 510 172"
                fill="none"
                stroke="rgba(168, 200, 240, 0.2)"
                strokeWidth="1.2"
              />

              {/* Subtle dashed planned flight route */}
              <path
                d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
                fill="none"
                stroke="rgba(168, 200, 240, 0.24)"
                strokeWidth="2"
                strokeDasharray="6 7"
                strokeLinecap="round"
              />

              {/* Illuminated golden contrail drawn along progress */}
              <path
                d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
                fill="none"
                stroke="url(#loaderGoldArc)"
                strokeWidth="3.2"
                strokeLinecap="round"
                filter="url(#loaderGlow)"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - progress}
              />

              {/* Origin hub marker */}
              <circle cx={P0.x} cy={P0.y} r="10" fill="url(#nodeGlow)" opacity="0.55" />
              <circle cx={P0.x} cy={P0.y} r="4.5" fill="#f7e8b3" stroke="#0b1c38" strokeWidth="1.5" />
              <text
                x={P0.x}
                y={P0.y + 24}
                textAnchor="middle"
                fill="#9eb4d1"
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="0.08em"
              >
                HOME
              </text>

              {/* Destination hub marker */}
              <circle
                cx={P2.x}
                cy={P2.y}
                r="11"
                fill="url(#nodeGlow)"
                opacity={0.3 + progress * 0.65}
              />
              <circle
                cx={P2.x}
                cy={P2.y}
                r="5"
                fill={progress > 0.92 ? '#f7e8b3' : '#1b3b6e'}
                stroke="#e8c872"
                strokeWidth="1.6"
              />
              <text
                x={P2.x}
                y={P2.y + 24}
                textAnchor="middle"
                fill="#e8c872"
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="0.08em"
              >
                GLOBAL
              </text>

              {/* Sculpted flying aircraft oriented to exact Bezier tangent */}
              <g
                transform={`translate(${plane.x}, ${plane.y}) rotate(${plane.angle})`}
                filter="url(#loaderGlow)"
              >
                {/* Warm jet contrail wisp right behind tail */}
                <line
                  x1="-34"
                  y1="0"
                  x2="-16"
                  y2="0"
                  stroke="#f9efc9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Main wings (gold top & underside depth) */}
                <path d="M -2 0 L -11 -16 L -4 -16 L 9 0 Z" fill="#e8c872" />
                <path d="M -2 0 L -11 16 L -4 16 L 9 0 Z" fill="#d4aa48" />
                {/* Tail stabilizers */}
                <path d="M -14 0 L -21 -8 L -17 -8 L -9 0 Z" fill="#e8c872" />
                <path d="M -14 0 L -21 8 L -17 8 L -9 0 Z" fill="#c99a36" />
                {/* Sleek ivory fuselage */}
                <path
                  d="M 22 0 C 19 -3.2 12 -4 4 -4 L -15 -2.2 L -19 0 L -15 2.2 L 4 4 C 12 4 19 3.2 22 0 Z"
                  fill="#f7f9fc"
                />
                {/* Cockpit visor accent */}
                <path d="M 15 -1.4 C 17.5 -0.8 17.5 0.8 15 1.4 L 12 1.2 L 12 -1.2 Z" fill="#1b4d8f" />
              </g>
            </svg>

            {/* Wordmark & synchronized progress bar */}
            <h1 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#f4f7fc] sm:text-3xl">
              AP Abroad Studies
            </h1>

            <div className="mt-5 h-1 w-64 overflow-hidden rounded-full bg-[#1a345c]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1d5ed8] via-[#e8c872] to-[#f9efc9] transition-[width] duration-75"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="mt-3 flex w-64 items-center justify-between text-xs text-[#9eb4d1]">
              <span>{ROUTE_LABELS[statusIndex]}</span>
              <span className="tabular-nums font-medium text-[#e8c872]">{pct}%</span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="focus-ring mt-7 cursor-pointer rounded-lg px-3 py-1.5 text-xs text-[#8ea3c2] transition-colors hover:text-[#f0d388]"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
