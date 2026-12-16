import { m } from 'framer-motion';
import HeroVisual from './HeroVisual';
import RoyaltyForm from './RoyaltyForm';
import SocietyMarquee from './SocietyMarquee';
import { easeOut, fadeUp } from '../lib/motion';

const headline = [
  { text: 'Find' },
  { text: 'royalties' },
  { text: 'you’re' },
  { text: 'owed', accent: true, suffix: '.' },
];

const wordMotion = (index) => ({
  initial: { opacity: 0, y: '0.32em' },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOut, delay: 0.05 + index * 0.07 },
});

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative bg-canvas">
      <div className="relative z-10 flex min-h-[calc(100dvh-80px)] flex-col md:min-h-[calc(100dvh-96px)]">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6">
          <div className="flex flex-1 flex-col justify-center pb-10 pt-20 md:pt-32 lg:pt-36">
            <div className="grid gap-10 md:grid-cols-2 md:gap-10 xl:gap-16">
              <div>
                <h1
                  id="hero-heading"
                  className="max-w-2xl text-[2.625rem] font-extrabold leading-none tracking-tight text-balance text-fg-primary min-[400px]:text-5xl md:text-6xl lg:text-7xl"
                >
                  {headline.map((word, index) => (
                    <span key={word.text}>
                      <m.span className="inline-block" {...wordMotion(index)}>
                        {word.accent ? <span className="text-brand">{word.text}</span> : word.text}
                        {word.suffix}
                      </m.span>
                      {index < headline.length - 1 && ' '}
                    </span>
                  ))}
                </h1>

                <m.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.35}
                  className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg"
                >
                  Monetunes scans 200+ collection societies to find black box royalties that belong
                  to you. Keep 100% ownership.
                </m.p>

                <m.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
                  <RoyaltyForm />
                </m.div>
              </div>

              <div className="hidden self-start md:block md:pt-2">
                <HeroVisual />
              </div>
            </div>
          </div>

          <SocietyMarquee />
        </div>
      </div>
    </section>
  );
}
