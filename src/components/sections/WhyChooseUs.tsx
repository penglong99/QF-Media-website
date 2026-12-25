import { motion } from 'framer-motion';
import { FiAward, FiCamera, FiClock, FiLayers, FiStar, FiUsers } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import qfLogo from '@/assets/QF Logo-02.png';

const reasons: { title: string; description: string; icon: IconType }[] = [
  {
    title: 'Creative Excellence',
    description: 'Every project is crafted with originality and attention to detail.',
    icon: FiStar,
  },
  {
    title: 'Professional Equipment',
    description: 'High-end cameras, lighting, audio, and livestream systems for exceptional results.',
    icon: FiCamera,
  },
  {
    title: 'Reliable & On Time',
    description: 'Efficient production workflows that meet deadlines without compromising quality.',
    icon: FiClock,
  },
  {
    title: 'Client-Centered Approach',
    description: 'We work closely with you to understand your vision and deliver tailored solutions.',
    icon: FiUsers,
  },
  {
    title: 'Complete Media Solutions',
    description: 'From livestreaming and photography to video production, studio services, and editing.',
    icon: FiLayers,
  },
  {
    title: 'Trusted Results',
    description: 'Consistent quality that helps brands, businesses, and organizations make a lasting impression.',
    icon: FiAward,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** Camera lens whose iris opens on the QF Media logo. Motion lives in index.css (.qf-lens-*). */
function Lens() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <radialGradient id="qf-lens-glass" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#2f7fe0" />
          <stop offset="55%" stopColor="#154a94" />
          <stop offset="100%" stopColor="#071a38" />
        </radialGradient>
        <linearGradient id="qf-lens-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c4f94" />
          <stop offset="50%" stopColor="#0b2247" />
          <stop offset="100%" stopColor="#050f22" />
        </linearGradient>
        <linearGradient id="qf-lens-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071a38" />
          <stop offset="100%" stopColor="#123d7c" />
        </linearGradient>
        <clipPath id="qf-lens-clip">
          <circle cx="200" cy="200" r="138" />
        </clipPath>
      </defs>

      {/* Barrel and turning focus ring */}
      <circle cx="200" cy="200" r="196" fill="url(#qf-lens-body)" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="2" />
      <circle className="qf-lens-ring" cx="200" cy="200" r="181" stroke="#7dd3fc" strokeOpacity="0.7" strokeWidth="14" pathLength={400} strokeDasharray="0.8 3.2" />
      <circle cx="200" cy="200" r="160" fill="#050f22" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="2" />

      <g clipPath="url(#qf-lens-clip)">
        <circle cx="200" cy="200" r="138" fill="url(#qf-lens-glass)" />
        <image href={qfLogo} x="128" y="128" width="144" height="144" preserveAspectRatio="xMidYMid meet" className="brightness-0 invert" />
        <g className="qf-lens-iris">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 200 200)`}>
              <path className="qf-lens-blade" d="M257.7 100L84.5 -200H-300V100Z" fill="url(#qf-lens-blade)" stroke="#7dd3fc" strokeOpacity="0.75" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      </g>
      <circle cx="200" cy="200" r="138" stroke="#7dd3fc" strokeWidth="3" />
      {/* Reflections on the front glass */}
      <path d="M92 158A118 118 0 0 1 158 92" stroke="#fff" strokeOpacity="0.75" strokeWidth="7" strokeLinecap="round" />
      <path d="M302 258A118 118 0 0 1 276 290" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function ReasonList({ items, side }: { items: typeof reasons; side: 'left' | 'right' }) {
  const left = side === 'left';
  return (
    <ul className="divide-y divide-white/15 sm:grid sm:h-full sm:grid-rows-3">
      {items.map((reason, i) => (
        <motion.li
          key={reason.title}
          initial={{ opacity: 0, x: left ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease }}
          className={`group flex items-start gap-5 py-7 ${left ? 'lg:flex-row-reverse lg:text-right' : ''}`}
        >
          <reason.icon
            aria-hidden="true"
            className="mt-1 h-7 w-7 shrink-0 text-lime transition-transform duration-500 group-hover:scale-125"
          />
          <div>
            <h3 className="text-2xl leading-tight text-white xl:text-[1.75rem]">{reason.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{reason.description}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="qf-band py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="WHY CHOOSE QF MEDIA"
          title="CREATIVITY. QUALITY. RELIABILITY."
          description="Every project is built on three promises: creative storytelling, uncompromising quality, and dependable service. We combine professional expertise with a passion for visual excellence to create content that informs, inspires, and leaves a lasting impression."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
          className="relative isolate mt-14 grid grid-cols-1 gap-x-10 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#0b2a5c] to-[#050f22] px-6 py-8 shadow-glass sm:grid-cols-2 sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:grid-cols-[1fr_300px_1fr] lg:py-8 xl:grid-cols-[1fr_400px_1fr] xl:gap-x-12"
        >
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-full w-[70%] -translate-x-1/2 rounded-[50%] bg-[#2f7fe0]/30 blur-[90px]" />
          <ReasonList items={reasons.slice(0, 3)} side="left" />
          <div className="order-first mx-auto mb-4 aspect-square self-center w-full max-w-[260px] sm:col-span-2 sm:max-w-[340px] lg:order-none lg:col-span-1 lg:mb-0 lg:max-w-none">
            <Lens />
          </div>
          <div className="border-t border-white/15 sm:border-t-0">
            <ReasonList items={reasons.slice(3)} side="right" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
