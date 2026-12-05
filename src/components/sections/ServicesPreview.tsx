import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';

export default function ServicesPreview() {
  return (
    <section className="qf-band py-24 lg:py-36">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What We Do"
            title="EVERYTHING YOU NEED. ALL IN ONE PLACE."
            description="From livestreaming and video production to photography and studio services, QF Media delivers complete creative solutions under one roof."
          />
          <div className="shrink-0">
            <Button to="/services" variant="outline" icon={<FiArrowRight />}>
              All Services
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/services#${service.id}`}
                className="qf-tile group flex h-full flex-col justify-between"
              >
                {/* Hover light sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-deep/0 blur-3xl transition-colors duration-700 group-hover:bg-accent-deep/40"
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="qf-icon-badge group-hover:border-lime/60 group-hover:bg-lime group-hover:text-background">
                      <service.icon aria-hidden="true" />
                    </span>
                    <span className="font-label text-sm tracking-[0.2em] text-white/35">{service.timecode}</span>
                  </div>
                  <h3 className="mt-7 text-[1.75rem] leading-tight text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted/80">{service.shortDescription}</p>
                </div>
                <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-label text-sm font-semibold tracking-wide text-white/60 transition-colors group-hover:text-lime">
                    Learn more
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-background">
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
