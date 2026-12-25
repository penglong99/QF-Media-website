import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { FaTelegramPlane } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { socialLinks } from '@/data/social';

const ease = [0.22, 1, 0.36, 1] as const;

const telegramUrl = socialLinks.find((social) => social.name === 'Telegram')?.url;

/** Stage lights along the top edge: position, sweep angles (deg) and pace */
const beams = [
  { left: '12%', from: -34, to: -8, duration: 11 },
  { left: '36%', from: 12, to: -20, duration: 14 },
  { left: '64%', from: -12, to: 20, duration: 13 },
  { left: '88%', from: 34, to: 8, duration: 12 },
];

const corners = [
  'left-0 top-0 rounded-tl-xl border-l-2 border-t-2',
  'right-0 top-0 rounded-tr-xl border-r-2 border-t-2',
  'bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2',
  'bottom-0 right-0 rounded-br-xl border-b-2 border-r-2',
];

export default function ContactCTA() {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
          className="relative isolate overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#0b2a5c] to-[#050f22] px-4 py-14 text-center shadow-glass sm:rounded-[2.5rem] sm:px-12 sm:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            {beams.map((beam) => (
              <span
                key={beam.left}
                className="qf-beam"
                style={
                  {
                    left: beam.left,
                    '--beam-from': `${beam.from}deg`,
                    '--beam-to': `${beam.to}deg`,
                    animationDuration: `${beam.duration}s`,
                  } as CSSProperties
                }
              />
            ))}
            {/* Light pooling on the stage floor */}
            <div className="absolute -bottom-24 left-1/2 h-56 w-[85%] -translate-x-1/2 rounded-[50%] bg-[#2f7fe0]/40 blur-[70px]" />
          </div>

          <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-12 sm:py-16">
            {/* Viewfinder corners close in on the message, like a camera finding focus */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.18 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, delay: 0.35, ease }}
              className="pointer-events-none absolute inset-0"
            >
              {corners.map((corner) => (
                <span key={corner} className={`absolute h-10 w-10 border-lime sm:h-14 sm:w-14 ${corner}`} />
              ))}
            </motion.div>

            <p className="text-base font-medium text-white sm:text-lg">Your story starts here</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl leading-[1.06] text-white sm:text-6xl">
              LET'S TURN YOUR VISION INTO SOMETHING UNFORGETTABLE.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Whether it's a corporate event, livestream, commercial, or creative campaign, QF Media is ready to bring
              your ideas to life with professionalism, creativity, and precision.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
                Start a Project
              </Button>
              {telegramUrl && (
                <Button href={telegramUrl} variant="outline" icon={<FaTelegramPlane />}>
                  Message on Telegram
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}