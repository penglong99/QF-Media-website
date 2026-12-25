import { motion } from 'framer-motion';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import PageHeader from '@/components/layout/PageHeader';
import PhotoCollage from '@/components/ui/PhotoCollage';
import MissionVision from '@/components/sections/MissionVision';
import CoreValues from '@/components/sections/CoreValues';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Equipment from '@/components/sections/Equipment';
import TrustedBy from '@/components/sections/TrustedBy';
import ContactCTA from '@/components/sections/ContactCTA';
import HuyImage from '@/assets/huy-mouyheng-founder-wide.jpg';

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
        aside={<PhotoCollage />}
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

      <MissionVision />

      <CoreValues />
      <WhyChooseUs />
      <Equipment />
      <TrustedBy />

      <ContactCTA />
    </>
  );
}
