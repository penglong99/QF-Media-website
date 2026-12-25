import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import ServiceGraphic from '@/components/sections/ServiceGraphic';
import { services } from '@/data/services';

/** First and last cards take two columns, so six services fill the grid evenly */
const wideServices = ['livestream-production', 'graphic-design'];

export default function ServicesPreview() {
  return (
    <section className="qf-band py-24 lg:py-32">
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

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => {
            const wide = wideServices.includes(service.id);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={wide ? 'sm:col-span-2' : ''}
              >
                <Link
                  to={`/services#${service.id}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border shadow-glass transition duration-500 hover:-translate-y-1.5 hover:border-lime/70 ${
                    wide
                      ? 'border-white/15 bg-gradient-to-b from-[#154a94] to-[#0b2a5c]'
                      : 'border-white/10 bg-gradient-to-b from-[#0b2a5c] to-[#071a38]'
                  }`}
                >
                  <div
                    className={`shrink-0 transition-transform duration-700 ease-out group-hover:scale-105 ${
                      wide ? 'h-44 text-lime-soft sm:h-56 xl:h-52' : 'h-44 text-lime'
                    }`}
                  >
                    <ServiceGraphic id={service.id} />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-3 sm:px-7 sm:pb-7">
                    <h3 className={`leading-tight text-white ${wide ? 'text-3xl sm:text-4xl' : 'text-[1.75rem]'}`}>
                      {service.title}
                    </h3>
                    <p className={`mb-7 mt-3 max-w-prose leading-relaxed ${wide ? 'text-base text-white/85' : 'text-[15px] text-muted'}`}>
                      {service.shortDescription}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="font-label text-base font-semibold text-white transition-colors group-hover:text-lime-soft">
                        Learn more
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-background">
                        <FiArrowUpRight aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}