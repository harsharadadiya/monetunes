import { m } from 'framer-motion';
import { marqueeSocieties } from '../data/societies';
import { fadeUp } from '../lib/motion';

function LogoRow({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marqueeSocieties.map((society) => (
        <li
          key={society.name}
          className="flex h-14 w-[148px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
        >
          <img
            src={society.logo}
            alt={hidden ? '' : `${society.name} logo`}
            width="80"
            height="80"
            loading={hidden ? 'lazy' : 'eager'}
            decoding="async"
            className="size-14 object-contain opacity-70 transition-opacity duration-200 hover:opacity-100 md:size-20"
          />
        </li>
      ))}
    </ul>
  );
}

export default function SocietyMarquee() {
  return (
    <m.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0.75}
      className="shrink-0 overflow-hidden border-t border-fg-primary/8 pb-10 pt-7 md:pb-16"
    >
      <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-secondary">
        We reconcile across 200+ societies
      </h2>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-canvas to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-canvas to-transparent md:w-32" />

        <div className="flex w-max animate-marquee items-center will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </m.div>
  );
}
