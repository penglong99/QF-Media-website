import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function ContactCTA() {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="qf-panel px-6 py-20 text-center sm:px-16 lg:py-28"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-deep/35 blur-[140px] animate-pulse-glow" />
            <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-lime/10 blur-[100px]" />
            <div className="qf-grain" />
          </div>

          <div className="relative">
            <span className="qf-eyebrow">YOUR STORY STARTS HERE</span>
            <h2 className="mx-auto mt-7 max-w-3xl text-4xl leading-[1.06] text-white sm:text-6xl">
              LET'S TURN YOUR VISION INTO SOMETHING UNFORGETTABLE.
            </h2>
            <p className="qf-body mx-auto mt-6 max-w-xl text-base sm:text-lg">
              Whether it's a corporate event, livestream, commercial, or creative campaign, QF Media is ready to bring
              your ideas to life with professionalism, creativity, and precision.
            </p>
            <div className="mt-10 flex justify-center">
              <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
                Start a Project
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
