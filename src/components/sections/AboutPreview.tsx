import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCamera, FiHome, FiMapPin, FiRadio, FiVideo } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import heroPic from '@/assets/hero-pic.png';

const ease = [0.22, 1, 0.36, 1] as const;

const specialties = [
  { label: 'Livestreaming', icon: FiRadio, to: '/services#livestream-production' },
  { label: 'Photography', icon: FiCamera, to: '/services#photography' },
  { label: 'Videography', icon: FiVideo, to: '/services#videography' },
  { label: 'Studio', icon: FiHome, to: '/services#studio-rental' },
];

const corners = [
  'left-0 top-0 rounded-tl-xl border-l-2 border-t-2',
  'right-0 top-0 rounded-tr-xl border-r-2 border-t-2',
  'bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2',
  'bottom-0 right-0 rounded-br-xl border-b-2 border-r-2',
];

export default function AboutPreview() {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
          className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0b2a5c] to-[#050f22] p-4 shadow-glass sm:rounded-[2.5rem] sm:p-8 lg:grid-cols-2 lg:gap-14"
        >
          {/* One stage light over the copy, matching the closing section */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <span
              className="qf-beam"
              style={{ left: '94%', '--beam-from': '38deg', '--beam-to': '14deg' } as CSSProperties}
            />
          </div>

          {/* Photo */}
          <div className="group relative h-[400px] overflow-hidden rounded-[1.5rem] sm:h-[540px] lg:h-full lg:min-h-[600px]">
            <img
              src={heroPic}
              alt="QF Media receiving a framed certificate on stage"
              className="absolute inset-0 h-full w-full object-cover object-[60%_50%] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050f22] via-[#050f22]/40 via-25% to-transparent to-50%" />
            {/* Viewfinder corners close in on the photo, like a camera finding focus */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.15 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, delay: 0.35, ease }}
              className="pointer-events-none absolute inset-4 sm:inset-5"
            >
              {corners.map((corner) => (
                <span key={corner} className={`absolute h-10 w-10 border-white sm:h-12 sm:w-12 ${corner}`} />
              ))}
            </motion.div>
            <div className="absolute inset-x-8 bottom-7 flex flex-wrap items-center justify-between gap-x-4 text-sm text-white sm:inset-x-10 sm:bottom-9 sm:text-base">
              <p className="flex items-center gap-2">
                <FiMapPin className="shrink-0 text-lime" aria-hidden="true" />
                Based in Phnom Penh, Cambodia.
              </p>
              <p className="font-label font-semibold text-lime-soft">QF. 2026</p>
            </div>
          </div>

          {/* Copy */}
          <div className="px-2 pb-6 sm:px-4 lg:py-10 lg:pl-0 lg:pr-6">
            <SectionHeading
              eyebrow="About Us"
              title="WE DON'T JUST CAPTURE MOMENTS."
              description="QF Media is a professional media production company specializing in premium livestreaming, photography, videography, and studio production. We combine creativity, technical expertise, and attention to detail to create visual experiences that inspire audiences, strengthen brands, and make every moment unforgettable."
            />

            <ul className="mt-8 grid grid-cols-1 gap-x-6 min-[360px]:grid-cols-2">
              {specialties.map(({ label, icon: Icon, to }) => (
                <li key={label} className="border-t border-white/15">
                  <Link
                    to={to}
                    className="flex items-center gap-3 py-4 text-sm font-medium text-white transition-colors duration-300 hover:text-lime-soft sm:text-base"
                  >
                    <Icon className="shrink-0 text-lg text-lime" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button to="/about" variant="primary" icon={<FiArrowRight />}>
                More About Us
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}