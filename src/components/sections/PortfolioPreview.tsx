import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import FacebookVideo from '@/components/ui/FacebookVideo';
import { portfolioItems } from '@/data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

const featured = portfolioItems.filter((item) => item.featured).slice(0, 3);

const corners = [
  'left-0 top-0 rounded-tl-xl border-l-2 border-t-2',
  'right-0 top-0 rounded-tr-xl border-r-2 border-t-2',
  'bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2',
  'bottom-0 right-0 rounded-br-xl border-b-2 border-r-2',
];

export default function PortfolioPreview() {
  return (
    <section className="py-24 lg:py-32">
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

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {featured.map((item, i) => {
            const lead = i === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: lead ? 0 : (i - 1) * 0.12, ease }}
                className={`group flex flex-col overflow-hidden rounded-[2rem] border shadow-glass transition-colors duration-500 hover:border-lime/70 ${
                  lead
                    ? 'border-white/15 bg-gradient-to-r from-[#154a94] to-[#0b2a5c] sm:rounded-[2.5rem] md:col-span-2'
                    : 'border-white/10 bg-gradient-to-b from-[#0b2a5c] to-[#071a38]'
                }`}
              >
                {/* Picture: nothing sits on top of the people in it */}
                <div className={`relative overflow-hidden bg-[#071a38] ${lead ? 'aspect-[4/3] sm:aspect-video' : 'aspect-[3/2]'}`}>
                  {item.facebookVideoUrl ? (
                    <FacebookVideo url={item.facebookVideoUrl} title={item.title} />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="qf-work-photo absolute inset-0 h-full w-full object-cover"
                      style={{ animationDelay: `${i * -5}s` }}
                    />
                  )}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 1.12 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1.1, delay: 0.35, ease }}
                    className="pointer-events-none absolute inset-4 sm:inset-5"
                  >
                    {corners.map((corner) => (
                      <span key={corner} className={`absolute h-8 w-8 border-white sm:h-12 sm:w-12 ${corner}`} />
                    ))}
                  </motion.div>
                </div>

                <div
                  className={`flex flex-1 flex-col gap-2 p-6 sm:p-7 ${
                    lead ? 'sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-8 sm:px-10 sm:py-8' : ''
                  }`}
                >
                  <p className={`text-base font-medium ${lead ? 'shrink-0 text-white' : 'text-lime-soft'}`}>{item.category}</p>
                  <h3 className={`leading-tight text-white ${lead ? 'text-3xl sm:text-5xl' : 'text-[1.75rem] md:text-2xl lg:text-3xl'}`}>
                    {item.title}
                  </h3>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}