import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ServiceGraphic from '@/components/sections/ServiceGraphic';
import { services } from '@/data/services';

const ease = [0.22, 1, 0.36, 1] as const;

const corners = [
  'left-0 top-0 rounded-tl-lg border-l-2 border-t-2',
  'right-0 top-0 rounded-tr-lg border-r-2 border-t-2',
  'bottom-0 left-0 rounded-bl-lg border-b-2 border-l-2',
  'bottom-0 right-0 rounded-br-lg border-b-2 border-r-2',
];

/** Studio monitor that plays each service in turn; the list below jumps to that service */
export default function ServiceMonitor() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = services[active];

  return (
    <div className="flex h-full items-center">
      <div className="qf-monitor w-full rounded-[1.75rem] border border-white/15 bg-[#071a38] p-3 shadow-glass">
        <div
          aria-hidden="true"
          className="relative h-[210px] overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-[#1b57ab] to-[#0b2a5c] sm:h-[270px] lg:h-[250px]"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0 flex flex-col justify-center gap-2 text-center text-lime-soft"
            >
              <div className="h-[130px] sm:h-[170px] lg:h-[155px]">
                <ServiceGraphic id={current.id} />
              </div>
              <p className="px-8 font-display text-xl leading-tight text-white sm:text-2xl">{current.title}</p>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-3">
            {corners.map((corner) => (
              <span key={corner} className={`absolute h-6 w-6 border-white ${corner}`} />
            ))}
          </div>
        </div>

        <ul className="mt-3 grid grid-cols-2 gap-1.5">
          {services.map((service, i) => {
            const live = i === active;
            return (
              <li key={service.id}>
                <Link
                  to={`/services#${service.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`relative flex h-full min-h-[48px] items-center gap-2.5 overflow-hidden rounded-xl px-3 py-2 text-left text-[13px] font-medium capitalize leading-tight transition-colors duration-300 ${
                    live ? 'bg-[#154a94] text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  <service.icon aria-hidden="true" className={`shrink-0 text-lg ${live ? 'text-lime-soft' : 'text-lime'}`} />
                  {service.title.toLowerCase()}
                  {live && !reduceMotion && (
                    // The bar filling up is the timer: when it ends, the next service plays
                    <span
                      aria-hidden="true"
                      className="qf-monitor-timer absolute inset-x-0 bottom-0 h-[3px] bg-lime"
                      onAnimationEnd={() => setActive((i + 1) % services.length)}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
