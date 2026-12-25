import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaTelegramPlane } from 'react-icons/fa';
import { FiPlus } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { socialLinks } from '@/data/social';
import qfLogo from '@/assets/QF Logo-02.png';

const ease = [0.22, 1, 0.36, 1] as const;

const telegramUrl = socialLinks.find((social) => social.name === 'Telegram')?.url;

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

/** Interview microphone with sound travelling out from both sides */
function Microphone() {
  return (
    <svg
      viewBox="0 0 320 250"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="122" y="14" width="76" height="132" rx="38" fill="#0b2a5c" />
      <path d="M124 82h72M124 98h72" />
      <path d="M134 32h52M126 48h68M124 64h72M148 16v64M172 16v64" opacity="0.5" />
      <circle cx="160" cy="120" r="6" fill="currentColor" stroke="none" />
      <path d="M100 92v14a60 60 0 0 0 120 0V92M160 166v56M116 236c0-10 12-14 44-14s44 4 44 14z" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="qf-sg-wave" style={{ animationDelay: `${i * 0.35}s` }}>
          <path d={`M${80 - i * 26} ${62 - i * 13}q${-16 - i * 5} ${24 + i * 13} 0 ${48 + i * 26}`} />
          <path d={`M${240 + i * 26} ${62 - i * 13}q${16 + i * 5} ${24 + i * 13} 0 ${48 + i * 26}`} />
        </g>
      ))}
    </svg>
  );
}

/** Reply from QF Media: typing dots first, then the answer */
function Answer({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const typing = reduceMotion ? 0 : 0.9;
  return (
    <div className="flex items-end gap-3 pb-7 pr-2 sm:pr-14">
      <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#071a38]">
        <img src={qfLogo} alt="" className="h-9 w-9 object-contain brightness-0 invert" />
      </span>
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.15, ease }}
        className="relative origin-bottom-left rounded-3xl rounded-bl-md bg-[#1f62bd] px-6 py-4"
      >
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: typing }}
            className="absolute inset-y-0 left-6 flex items-center gap-1.5"
          >
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="qf-typing-dot h-2 w-2 rounded-full bg-white" style={{ animationDelay: `${dot * 0.15}s` }} />
            ))}
          </motion.span>
        )}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: typing + 0.1 }}
          className="text-base leading-relaxed text-white sm:text-lg"
        >
          {text}
        </motion.p>
      </motion.div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
          className="grid grid-cols-1 gap-10 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0b2a5c] to-[#050f22] p-6 shadow-glass sm:rounded-[2.5rem] sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
        >
          <div className="flex flex-col lg:col-span-5">
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
            <div className="my-8 h-48 text-lime-soft sm:h-60 lg:my-auto lg:h-64 lg:py-2">
              <Microphone />
            </div>
            {telegramUrl && (
              <div className="text-center">
                <Button href={telegramUrl} variant="primary" icon={<FaTelegramPlane />}>
                  Message on Telegram
                </Button>
              </div>
            )}
          </div>

          {/* Fixed minimum height keeps the panel steady while answers open and close */}
          <div className="divide-y divide-white/15 lg:col-span-7 lg:min-h-[582px]">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-q-${index}`;
              const panelId = `${baseId}-a-${index}`;

              return (
                <div key={item.question}>
                  <h3 className="font-sans">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`text-lg font-semibold leading-snug transition-colors duration-300 sm:text-xl ${
                          isOpen ? 'text-lime-soft' : 'text-white group-hover:text-lime-soft'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-500 ${
                          isOpen
                            ? 'rotate-[135deg] border-lime bg-lime text-background'
                            : 'border-white/30 text-white group-hover:border-lime group-hover:text-lime'
                        }`}
                        aria-hidden="true"
                      >
                        <FiPlus />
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
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                      >
                        <Answer text={item.answer} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
