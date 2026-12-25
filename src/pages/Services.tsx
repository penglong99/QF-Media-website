import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import PageHeader from '@/components/layout/PageHeader';
import ContactCTA from '@/components/sections/ContactCTA';
import ServiceMonitor from '@/components/sections/ServiceMonitor';
import FAQ from '@/components/sections/FAQ';
import { services } from '@/data/services';
import { processSteps } from '@/data/values';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore QF Media's services in Cambodia: livestream production, videography, photography, studio rental, podcast & audio, and graphic design packages."
      />

      <PageHeader
        eyebrow="our service"
        title="CREATIVE SOLUTIONS. PROFESSIONAL EXECUTION."
        description="From livestreaming and video production to photography and studio services, QF Media delivers premium media solutions that help brands, businesses, organizations, and events tell their stories with impact.

Every project is unique. Our standard never changes: exceptional quality, creative storytelling, and dependable execution.
"
        aside={<ServiceMonitor />}
      />

      {/* Service list */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="space-y-8 lg:space-y-10">
            {services.map((service, i) => {
              const reversed = i % 2 === 1;
              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.9, ease }}
                  className="group scroll-mt-28 overflow-hidden rounded-[2rem] border border-white/10 bg-card/30 p-3 backdrop-blur-sm transition-colors duration-500 hover:border-accent/40 sm:p-4"
                >
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4">
                    {/* Visual block */}
                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                      <div className="qf-viewfinder relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-accent-deep via-deep to-background p-8 sm:p-10">
                        <service.icon
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-10 -right-8 text-[14rem] text-white/[0.06] transition-transform duration-[1.2s] ease-out group-hover:-rotate-6 group-hover:scale-110"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-white backdrop-blur-md">
                            <service.icon aria-hidden="true" />
                          </span>
                          <span className="rounded-full border border-white/20 px-3 py-1 font-label text-sm tracking-[0.2em] text-lime">
                            {service.timecode}
                          </span>
                        </div>
                        <h2 className="relative mt-10 text-4xl leading-[1.05] text-white sm:text-[2.6rem]">{service.title}</h2>
                        <span className="vf-br" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Copy */}
                    <div className={`flex flex-col justify-center p-5 sm:p-8 lg:col-span-7 lg:p-10 ${reversed ? 'lg:order-1' : ''}`}>
                      <p className="qf-body text-lg">{service.description}</p>
                      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {service.features.map((feature, fi) => (
                          <motion.li
                            key={feature}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 + fi * 0.07, ease }}
                            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/85"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-[11px] text-background">
                              <FiCheck aria-hidden="true" />
                            </span>
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Process timeline */}
      <section className="qf-band py-24 lg:py-32">
        <Container>
          <SectionHeading
            eyebrow="Our Process"
            title="FROM IDEA TO FINAL DELIVERY."
            description="Every project follows a structured production workflow, ensuring creativity, efficiency, and exceptional quality from start to finish."
            align="center"
          />

          <div className="relative mt-16">
            {/* Connecting line (desktop) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.6, ease }}
              className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-gradient-to-r from-lime via-accent to-transparent lg:block"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease }}
                  className="group relative"
                >
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-background font-label text-lg font-bold text-lime transition-colors duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-background">
                    {step.timecode}
                  </span>
                  <div className="mt-5 rounded-3xl border border-white/10 bg-card/30 p-6 transition-colors duration-500 group-hover:border-accent/40 group-hover:bg-card/60">
                    <h3 className="text-2xl text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted/80">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FAQ />

      <ContactCTA />
    </>
  );
}
