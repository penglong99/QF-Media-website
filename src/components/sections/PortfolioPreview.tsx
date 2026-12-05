import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { portfolioItems } from '@/data/portfolio';

const featured = portfolioItems.filter((item) => item.featured).slice(0, 3);

export default function PortfolioPreview() {
  return (
    <section className="py-24 lg:py-36">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="FEATURED WORK"
            title="SEE OUR WORK IN ACTION"
            description="From national events to corporate productions, discover the projects that showcase our creativity, precision, and passion."
          />
          <div className="shrink-0">
            <Button to="/contact" variant="outline" icon={<FiArrowRight />}>
              Work With Us
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-5 md:grid-rows-2">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50, clipPath: 'inset(12% 0% 0% 0% round 2rem)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? 'md:col-span-3 md:row-span-2' : 'md:col-span-2'}
            >
              <div
                className={`qf-viewfinder group relative block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-card ${
                  i === 0 ? 'aspect-[4/3] md:aspect-auto md:min-h-[560px]' : 'aspect-[4/3] md:aspect-auto md:min-h-[268px]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                  <div className="min-w-0 transition-transform duration-500 group-hover:-translate-y-1">
                    <span className="inline-flex rounded-full border border-white/15 bg-background/50 px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-lime backdrop-blur-md">
                      {item.category}
                    </span>
                    <h3 className={`mt-3 leading-tight text-white ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 translate-y-2 items-center justify-center rounded-full bg-lime text-lg text-background opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                </div>
                <span className="vf-br" aria-hidden="true" />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
