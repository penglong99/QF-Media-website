import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';

const ease = [0.22, 1, 0.36, 1] as const;

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.9, delay, ease },
});

/** Mission: a target, with rings travelling out from the centre */
function TargetGraphic() {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-full w-full">
      {[30, 60, 90].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} opacity="0.35" />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="100" cy="100" r="96" vectorEffect="non-scaling-stroke" className="qf-target-ring" style={{ animationDelay: `${i * -2}s` }} />
      ))}
      <path d="M100 2v28M100 170v28M2 100h28M170 100h28" opacity="0.7" />
      <circle cx="100" cy="100" r="7" fill="currentColor" stroke="none" />
    </svg>
  );
}

const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${(100 + radius * Math.cos(angle)).toFixed(2)} ${(100 + radius * Math.sin(angle)).toFixed(2)}`;
};

/** Vision: a camera aperture, like the one in the QF logo, turning slowly */
function ApertureGraphic() {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-full w-full">
      <circle cx="100" cy="100" r="96" opacity="0.5" />
      <g className="qf-aperture">
        <circle cx="100" cy="100" r="84" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d={`M${point(84, a)}L${point(38, a + 75)}`} />
        ))}
        <path d={`M${[75, 135, 195, 255, 315, 375].map((a) => point(38, a)).join('L')}Z`} />
      </g>
    </svg>
  );
}

export default function MissionVision() {
  return (
    <section className="qf-band py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <motion.article
            {...reveal(0)}
            className="relative flex flex-col justify-end overflow-hidden rounded-[2rem] border border-white/10 bg-[#071a38] p-7 pt-52 shadow-glass sm:rounded-[2.5rem] sm:p-12 sm:pt-60 lg:col-span-7"
          >
            <div className="absolute -right-14 -top-14 h-64 w-64 text-lime sm:-right-12 sm:-top-12 sm:h-80 sm:w-80">
              <TargetGraphic />
            </div>
            <h2 className="relative text-5xl leading-none text-white sm:text-6xl">Our Mission</h2>
            <p className="relative mt-6 text-xl font-medium leading-snug text-white sm:text-2xl sm:leading-snug">
              To deliver premium livestreaming, photography, videography, and studio production services with creativity, professionalism, and technical excellence.
            </p>
            <p className="relative mt-4 max-w-prose text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
              We are committed to helping businesses, organizations, and communities communicate their stories through impactful visual content while building lasting relationships based on trust and exceptional client experiences.
            </p>
          </motion.article>

          <motion.article
            {...reveal(0.15)}
            className="relative flex flex-col justify-end overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#154a94] to-[#0b2a5c] p-7 pt-52 shadow-glass sm:rounded-[2.5rem] sm:p-12 sm:pt-60 lg:col-span-5"
          >
            <div className="absolute -right-14 -top-14 h-60 w-60 text-lime-soft sm:h-[280px] sm:w-[280px]">
              <ApertureGraphic />
            </div>
            <h2 className="relative text-5xl leading-none text-white sm:text-6xl">Our Vision</h2>
            <p className="relative mt-6 text-xl font-medium leading-snug text-white sm:text-2xl sm:leading-snug">
              To become one of Cambodia's most trusted and recognized media production companies, transforming ideas into meaningful visual experiences through creativity, innovation, and excellence.
            </p>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}