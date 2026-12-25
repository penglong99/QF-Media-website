import { motion } from 'framer-motion';
import { FiAward, FiHeart, FiShield, FiStar, FiTrendingUp, FiUsers } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const ease = [0.22, 1, 0.36, 1] as const;

const coreValues: { title: string; description: string; icon: IconType }[] = [
  { title: 'Excellence', description: 'We pursue quality in every frame, every edit, and every project.', icon: FiAward },
  { title: 'Integrity', description: 'We build lasting relationships through honesty, professionalism, and accountability.', icon: FiShield },
  { title: 'Creativity', description: 'Every story deserves a unique perspective and thoughtful execution.', icon: FiStar },
  { title: 'Passion', description: 'We love what we do, and it shows in every production.', icon: FiHeart },
  { title: 'Innovation', description: 'We embrace new technologies and creative ideas to stay ahead.', icon: FiTrendingUp },
  { title: 'Collaboration', description: 'Great work is created together—with our clients and within our team.', icon: FiUsers },
];

/** Two strips of film: side by side as columns on tablets, full-width rows on desktop */
const strips = [coreValues.slice(0, 3), coreValues.slice(3)];

export default function CoreValues() {
  return (
    <section className="overflow-hidden py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Values"
          title="THE VALUES THAT DRIVE US"
          description="Our values guide every decision, every conversation, and every frame we create."
          align="center"
        />
      </Container>

      <div className="mx-auto mt-14 grid max-w-content grid-cols-1 px-5 sm:grid-cols-2 sm:gap-5 sm:px-8 lg:max-w-none lg:grid-cols-1 lg:gap-6 lg:px-0">
        {strips.map((strip, row) => (
          <motion.div
            key={row}
            initial={{ opacity: 0, x: row === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, ease }}
            className={`qf-film relative bg-[#050f22] px-10 shadow-glass lg:px-0 lg:py-11 ${row === 1 ? 'qf-film-reverse' : ''}`}
          >
            <span aria-hidden="true" className="qf-film-holes left-0 top-0" />
            <span aria-hidden="true" className="qf-film-holes bottom-0 right-0" />

            <ul className="mx-auto grid h-full max-w-content grid-cols-1 gap-2 py-2 sm:grid-rows-3 lg:grid-cols-3 lg:grid-rows-1 lg:gap-3 lg:px-10 lg:py-0">
              {strip.map((value, i) => (
                <li
                  key={value.title}
                  className="group relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-xl bg-gradient-to-b from-[#0b2a5c] to-[#071a38] p-6 lg:min-h-[270px] lg:p-8"
                >
                  {/* Projector light, passing from frame to frame */}
                  <span
                    aria-hidden="true"
                    className="qf-film-lit absolute inset-0 -z-10 bg-gradient-to-b from-[#1f62bd] to-[#0f3a7a]"
                    style={{ animationDelay: `${(row * 3 + i) * 2 - 12}s` }}
                  />
                  <value.icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="h-14 w-14 text-lime-soft transition-transform duration-500 ease-out group-hover:scale-110 lg:h-16 lg:w-16"
                  />
                  <div>
                    <h3 className="text-3xl leading-tight text-white lg:text-4xl">{value.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/85">{value.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
