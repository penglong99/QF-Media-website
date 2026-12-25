import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import imageLogo from '@/assets/image.png';
import goodCitizenLogo from '@/assets/good-citizen.png';
import scoutLogo from '@/assets/Scout.png';
import ssypeLogo from '@/assets/SSYPE.jpg';
import fusaacLogo from '@/assets/Fusacc.jpg';
import asiaTefLogo from '@/assets/asiatef.png';

const trustedLogos = [
  { id: 'ngo', name: '3rd National Scout Photo Contest', image: imageLogo },
  { id: 'good-citizen', name: 'Good Citizen', image: goodCitizenLogo },
  { id: 'company', name: 'Scout Cambodia', image: scoutLogo },
  { id: 'school', name: 'Sseayp Cambodia Contingent - Khemara Crew', image: ssypeLogo },
  { id: 'fusaac', name: 'FUSAAC', image: fusaacLogo },
  { id: 'asiatef', name: 'AsiaTEF', image: asiaTefLogo },
];

export default function TrustedBy() {
  return (
    <section className="qf-band py-24 lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="Trusted By"
          title="TRUSTED BY"
          description="We are proud to work with organizations across Cambodia, delivering high-quality media production, photography, videography, livestreaming, and creative solutions."
          align="center"
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-5 text-center font-label text-base italic text-lime"
        >
          Trusted by organizations that value quality, creativity, and professionalism.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trustedLogos.map((logo, index) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="qf-tile group flex flex-col items-center gap-6 text-center"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full bg-accent-deep/0 blur-xl transition-colors duration-500 group-hover:bg-accent-deep/50"
                />
                <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-2.5 ring-4 ring-white/10 transition duration-500 group-hover:scale-105 group-hover:ring-lime/50">
                  <img src={logo.image} alt={logo.name} loading="lazy" className="h-full w-full rounded-full object-contain" />
                </div>
              </div>
              <p className="flex min-h-[2.75rem] items-center font-label text-base font-medium leading-snug text-white/85">
                {logo.name}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
