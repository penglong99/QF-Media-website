import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import heroPic from '@/assets/hero-pic.png';

export default function AboutPreview() {
  return (
    <section className="py-24 lg:py-36">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-accent-deep/40 to-transparent blur-2xl" />
            <div className="qf-viewfinder group relative overflow-hidden rounded-[2rem] border border-white/15">
              <img
                src={heroPic}
                alt="QF-Media production crew on set"
                className="h-[440px] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 sm:h-[540px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <span className="vf-br" aria-hidden="true" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="qf-glass absolute -bottom-8 right-4 w-60 rounded-3xl p-5 sm:-right-6"
            >
              <p className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-lime">QF. 2026</p>
              <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted">
                <FiMapPin className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                Based in Phnom Penh, Cambodia.
              </p>
            </motion.div>
          </motion.div>

          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="About Us"
              title="WE DON'T JUST CAPTURE MOMENTS."
              description="QF Media is a professional media production company specializing in premium livestreaming, photography, videography, and studio production. We combine creativity, technical expertise, and attention to detail to create visual experiences that inspire audiences, strengthen brands, and make every moment unforgettable."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10"
            >
              <Button to="/about" variant="outline" icon={<FiArrowRight />}>
                More About Us
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
