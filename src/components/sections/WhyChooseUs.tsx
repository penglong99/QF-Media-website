import { motion } from 'framer-motion';
import { FiAward, FiCamera, FiClock, FiLayers, FiStar, FiUsers } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const reasons: { title: string; description: string; icon: IconType }[] = [
  {
    title: 'Creative Excellence',
    description: 'Every project is crafted with originality and attention to detail.',
    icon: FiStar,
  },
  {
    title: 'Professional Equipment',
    description: 'High-end cameras, lighting, audio, and livestream systems for exceptional results.',
    icon: FiCamera,
  },
  {
    title: 'Reliable & On Time',
    description: 'Efficient production workflows that meet deadlines without compromising quality.',
    icon: FiClock,
  },
  {
    title: 'Client-Centered Approach',
    description: 'We work closely with you to understand your vision and deliver tailored solutions.',
    icon: FiUsers,
  },
  {
    title: 'Complete Media Solutions',
    description: 'From livestreaming and photography to video production, studio services, and editing.',
    icon: FiLayers,
  },
  {
    title: 'Trusted Results',
    description: 'Consistent quality that helps brands, businesses, and organizations make a lasting impression.',
    icon: FiAward,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="qf-band py-24 lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="WHY CHOOSE QF MEDIA"
          title="CREATIVITY. QUALITY. RELIABILITY."
          description="Every project is built on three promises: creative storytelling, uncompromising quality, and dependable service. We combine professional expertise with a passion for visual excellence to create content that informs, inspires, and leaves a lasting impression."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="qf-tile group"
            >
              <div className="flex items-center justify-between">
                <span className="qf-icon-badge group-hover:border-lime/60 group-hover:bg-lime group-hover:text-background">
                  <reason.icon aria-hidden="true" />
                </span>
                <span className="bg-gradient-to-b from-lime-soft via-lime to-accent-deep bg-clip-text font-display text-5xl leading-none text-transparent opacity-80 drop-shadow-[0_0_14px_rgba(56,189,248,0.45)] transition-all duration-500 group-hover:opacity-100 group-hover:drop-shadow-[0_0_22px_rgba(56,189,248,0.8)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-7 text-2xl text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted/80">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
