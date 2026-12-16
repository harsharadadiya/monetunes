import { m } from 'framer-motion';
import markWhite from '../assets/brand/monetunes-mark-white.webp';
import { hubSocieties } from '../data/societies';
import { easeOut } from '../lib/motion';

const BRAND_RED = '#D81A37';
const HUB = { x: 626, y: 318, size: 132 };

const TRAIL = Array.from({ length: 16 }, (_, i) => ({
  width: +(2.6 - i * 0.08).toFixed(2),
  dash: Math.round(30 + (i * 310) / 15),
}));

const railPath = (society) =>
  `M${society.from[0]},${society.from[1]} L${society.rail[0]},${society.rail[1]}`;

const ariaLabel =
  'Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC and 200+ other collection societies';

export default function HeroVisual() {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
    >
      <m.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity, delay: 1.2 }}
      >
        <svg
          viewBox="360 150 532 336"
          preserveAspectRatio="xMaxYMid meet"
          className="block h-auto w-full"
          fill="none"
          role="img"
          aria-label={ariaLabel}
        >
          <title>{ariaLabel}</title>
          <defs>
            <linearGradient
              id="societyRail"
              gradientUnits="userSpaceOnUse"
              x1="459"
              y1="0"
              x2="787"
              y2="0"
            >
              <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
              <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
              <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          <g stroke="url(#societyRail)" strokeWidth="1.5" strokeLinecap="round">
            {hubSocieties.map((society, i) => (
              <m.path
                key={society.name}
                d={railPath(society)}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: easeOut, delay: 0.55 + i * 0.06 }}
              />
            ))}
          </g>

          <g stroke={BRAND_RED} strokeLinecap="butt">
            {hubSocieties.map((society) =>
              TRAIL.map((segment) => (
                <path
                  key={`${society.name}-${segment.dash}`}
                  className="society-flow"
                  d={railPath(society)}
                  strokeWidth={segment.width}
                  strokeDasharray={`${segment.dash} 2000`}
                  strokeDashoffset="-1000"
                  opacity="0.15"
                  style={{
                    animation: `society-flow-${society.arrive} ${society.duration}s ease ${society.delay}s infinite`,
                  }}
                />
              )),
            )}
          </g>

          {hubSocieties.map((society) => (
            <rect
              key={`land-${society.name}`}
              className="society-land"
              x={HUB.x - HUB.size / 2}
              y={HUB.y - HUB.size / 2}
              width={HUB.size}
              height={HUB.size}
              rx="12"
              fill="none"
              stroke={BRAND_RED}
              strokeWidth="1.5"
              style={{
                animation: `society-land-${society.arrive} ${society.duration}s linear ${society.delay}s infinite`,
              }}
            />
          ))}

          {hubSocieties.map((society, i) => (
            <g key={`node-${society.name}`} transform={`translate(${society.x} ${society.y})`}>
              <m.g
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: easeOut, delay: 0.35 + i * 0.08 }}
              >
                <circle
                  className="society-depart"
                  r="48"
                  fill="#F9F9F9"
                  fillOpacity="0.04"
                  stroke="rgb(249 249 249 / 0.18)"
                  strokeWidth="1"
                  style={{
                    animation: `society-depart ${society.duration}s linear ${society.delay}s infinite`,
                  }}
                />
                {society.logo ? (
                  <image
                    href={society.logo}
                    x={-society.size / 2}
                    y={-society.size / 2}
                    width={society.size}
                    height={society.size}
                    preserveAspectRatio="xMidYMid meet"
                  />
                ) : (
                  <text
                    fill={BRAND_RED}
                    fontSize="23"
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {society.label}
                  </text>
                )}
              </m.g>
            </g>
          ))}

          <g transform={`translate(${HUB.x} ${HUB.y})`}>
            <m.g
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.3 }}
            >
              <rect x="-66" y="-66" width="132" height="132" rx="12" fill={BRAND_RED} />
              <image href={markWhite} x="-33" y="-33" width="66" height="66" />
            </m.g>
          </g>
        </svg>
      </m.div>
    </m.div>
  );
}
