import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional visual: right side on large screens, below the text on small ones */
  aside?: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHeader({ eyebrow, title, description, aside }: PageHeaderProps) {
  return (
    <section className="p-2 sm:p-4">
      <div className="qf-panel">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-accent-deep/40 blur-[130px] animate-pulse-glow" />
          <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-lime/[0.06] blur-[120px]" />
          {/* Faint film-frame grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
          <div className="qf-grain" />
        </div>

        <Container className="relative z-10 pb-16 pt-36 sm:pb-20 lg:pb-24 lg:pt-44">
          <motion.div
            className={aside ? 'lg:max-w-[52%] xl:max-w-[62%]' : undefined}
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            <motion.span
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="qf-eyebrow"
            >
              {eyebrow}
            </motion.span>
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
                show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease } },
              }}
              className={`mt-6 max-w-4xl text-[2.6rem] leading-[1.05] text-white sm:text-6xl ${
                aside ? 'lg:text-[3.25rem] xl:text-[4.5rem]' : 'lg:text-[4.5rem]'
              }`}
            >
              {title}
            </motion.h1>
            {description && (
              <motion.p
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
                className="qf-body mt-7 max-w-2xl whitespace-pre-line text-base sm:text-lg"
              >
                {description.trim()}
              </motion.p>
            )}
          </motion.div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.35, ease }}
              className="mt-12 h-[420px] lg:absolute lg:bottom-0 lg:right-10 lg:top-24 lg:mt-0 lg:h-auto lg:w-[38%] xl:w-[32%]"
            >
              {aside}
            </motion.div>
          )}
        </Container>
      </div>
    </section>
  );
}
