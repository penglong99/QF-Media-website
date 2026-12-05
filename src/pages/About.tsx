import { motion } from 'framer-motion';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import PageHeader from '@/components/layout/PageHeader';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Equipment from '@/components/sections/Equipment';
import TrustedBy from '@/components/sections/TrustedBy';
import ContactCTA from '@/components/sections/ContactCTA';
import { FiAward, FiHeart, FiShield, FiStar, FiTrendingUp, FiUsers } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import HuyImage from '@/assets/Huy_Mouyheng.png';

const coreValues: { title: string; description: string; icon: IconType }[] = [
  { title: 'Excellence', description: 'We pursue quality in every frame, every edit, and every project.', icon: FiAward },
  { title: 'Integrity', description: 'We build lasting relationships through honesty, professionalism, and accountability.', icon: FiShield },
  { title: 'Creativity', description: 'Every story deserves a unique perspective and thoughtful execution.', icon: FiStar },
  { title: 'Passion', description: 'We love what we do, and it shows in every production.', icon: FiHeart },
  { title: 'Innovation', description: 'We embrace new technologies and creative ideas to stay ahead.', icon: FiTrendingUp },
  { title: 'Collaboration', description: 'Great work is created together—with our clients and within our team.', icon: FiUsers },
];

export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="Learn about QF Media's story, mission, values, and the professional equipment behind every production."
      />

      <PageHeader
        eyebrow="About QF-Media"
        title="WE BELIEVE EVERY STORY DESERVES TO BE TOLD BEAUTIFULLY."
        description="QF Media is a professional media production company based in Cambodia, specializing in premium livestreaming, photography, videography, and studio production. We help brands, businesses, organizations, and events communicate through compelling visual storytelling"
      />

      {/* Story */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div aria-hidden="true" className="absolute -inset-5 rounded-[2.75rem] bg-gradient-to-br from-accent-deep/50 via-transparent to-lime/10 blur-2xl" />
              <div className="qf-viewfinder group relative overflow-hidden rounded-[2rem] border border-white/15">
                <img
                  src={HuyImage}
                  alt="Huy Mouyheng"
                  className="h-[420px] w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105 sm:h-[540px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />

                {/* Name caption */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="qf-glass absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl px-5 py-4 sm:inset-x-6 sm:bottom-6 sm:px-6"
                >
                  <span aria-hidden="true" className="h-12 w-1 shrink-0 rounded-full bg-gradient-to-b from-lime to-accent-deep" />
                  <div className="min-w-0">
                    <p className="font-label text-[11px] font-semibold uppercase tracking-[0.25em] text-lime">Founder</p>
                    <p className="mt-1 font-display text-2xl leading-tight text-white sm:text-[1.9rem]">Huy Mouyheng</p>
                  </div>
                </motion.div>
                <span className="vf-br" aria-hidden="true" />
              </div>
            </motion.div>

            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="BUILT ON PASSION. DRIVEN BY PURPOSE."
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="qf-body mt-7 space-y-5 border-l-2 border-lime/70 pl-6 text-base sm:text-[17px]"
              >
                <p>
                  QF Media was founded on June 6, 2026 with a simple belief: every story deserves to be told with creativity, professionalism, and purpose.
                </p>
                <p>
                  What began as a passionate team of young creators has grown into a media production company dedicated to delivering premium livestreaming, photography, videography, and studio production services. We partner with ministry, businesses, organizations, NGOs, and event organizers to create visual experiences that connect with audiences and leave a lasting impression.
                </p>
                <p>
                  As we continue to grow, our commitment remains the same—to combine creativity, technical excellence, and reliable service in every project we deliver.
                </p>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="qf-band py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <GlassCard>
              <span className="qf-eyebrow">Mission</span>
              <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
                To deliver premium livestreaming, photography, videography, and studio production services with creativity, professionalism, and technical excellence. We are committed to helping businesses, organizations, and communities communicate their stories through impactful visual content while building lasting relationships based on trust and exceptional client experiences.
              </p>
            </GlassCard>
            <GlassCard>
              <span className="qf-eyebrow">Vision</span>
              <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
                To become one of Cambodia's most trusted and recognized media production companies, transforming ideas into meaningful visual experiences through creativity, innovation, and excellence.
              </p>
            </GlassCard>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-24 lg:py-32">
        <Container>
          <SectionHeading
            eyebrow="Our Values"
            title="THE VALUES THAT DRIVE US"
            description="Our values guide every decision, every conversation, and every frame we create."
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard className="h-full">
                  <span className="qf-icon-badge group-hover:border-lime/60 group-hover:bg-lime group-hover:text-background">
                    <value.icon aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl text-white">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted/80">{value.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <Equipment />
      <TrustedBy />

      <ContactCTA />
    </>
  );
}
