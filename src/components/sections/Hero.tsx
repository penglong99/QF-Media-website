import { motion } from 'framer-motion';
import { FiArrowRight, FiGrid } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import HeroGear from './HeroGear';

const headline = ['EVERY SECOND', 'SHOULD BE', 'UNFORGETTABLE'];

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
};

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const lineReveal = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease } },
};

export default function Hero() {
  return (
    <section className="p-2 sm:p-4">
      <div className="qf-panel flex min-h-[calc(100svh-1rem)] flex-col sm:min-h-[calc(100svh-2rem)]">
        {/* Ambient lighting */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute right-[6%] top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-accent-deep/40 blur-[140px] animate-pulse-glow" />
          <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-deep/70 blur-[120px]" />
          {/* Faint film-frame grid fading out from the gear */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_75%_50%,black,transparent_65%)]" />
          <div className="qf-grain" />
        </div>

        <Container className="relative z-10 flex flex-1 items-center pb-20 pt-28 lg:pb-24 lg:pt-32">
          <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Copy */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={container}
              className="flex min-w-0 flex-col lg:col-span-7"
            >
              <motion.span variants={rise} className="qf-eyebrow self-start">
                QF-Media — Premium quality. Fast delivery.
              </motion.span>

              <h1 className="mt-7 text-[9.4vw] leading-[1.02] text-white sm:text-6xl lg:text-[4.1rem] xl:text-[4.7rem]">
                {headline.map((word) => (
                  <span key={word} className="block overflow-hidden whitespace-nowrap pb-1">
                    <motion.span variants={lineReveal} className="block">
                      {word === 'UNFORGETTABLE' ? <span className="qf-gradient-text">{word}</span> : word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p variants={rise} className="qf-body mt-7 max-w-xl text-base sm:text-lg">
                We create impactful visual experiences through premium livestreaming, photography, videography, and
                studio production—helping brands, businesses, and events leave a lasting impression.
              </motion.p>

              <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-4">
                <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
                  Start a Project
                </Button>
                <Button to="/services" variant="outline" icon={<FiGrid />}>
                  Explore Services
                </Button>
              </motion.div>
            </motion.div>

            {/* Animated equipment showcase */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex min-w-0 items-center justify-center lg:col-span-5"
            >
              <HeroGear />
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
