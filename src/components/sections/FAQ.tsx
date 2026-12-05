import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const faqItems = [
  {
    question: 'Can you travel outside Phnom Penh?',
    answer: 'Yes. We provide media production services throughout Cambodia.',
  },
  {
    question: 'How many cameras do you use?',
    answer: 'We customize every production based on your project requirements.',
  },
  {
    question: 'Do you provide editing?',
    answer: 'Yes. Every production includes professional post-production options.',
  },
  {
    question: 'How long is delivery?',
    answer: 'Depending on the project, delivery typically ranges from 24 hours to 14 days.',
  },
  {
    question: 'Can I customize a package?',
    answer: 'Absolutely. Every quotation is tailored to your needs.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="py-24 lg:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-q-${index}`;
              const panelId = `${baseId}-a-${index}`;

              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-3xl border transition-colors duration-500 ${
                    isOpen ? 'border-accent/50 bg-card/70 shadow-glow-accent' : 'border-white/10 bg-card/30 hover:border-white/25'
                  }`}
                >
                  <h3 className="font-sans">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-label text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                        <span
                          className={`text-lg font-semibold leading-snug transition-colors ${
                            isOpen ? 'text-white' : 'text-white/85 group-hover:text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-500 ${
                          isOpen
                            ? 'rotate-180 border-lime bg-lime text-background'
                            : 'border-white/20 text-white group-hover:border-lime group-hover:text-lime'
                        }`}
                        aria-hidden="true"
                      >
                        <FiChevronDown />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="qf-body px-6 pb-6 pl-[3.75rem] pr-16 text-base sm:px-7 sm:pl-[4rem]">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
