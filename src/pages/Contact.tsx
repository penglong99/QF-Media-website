import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/layout/PageHeader';
import { socialLinks } from '@/data/social';
import { contactInfo } from '@/data/contact';

interface ContactMethod {
  label: string;
  value: string;
  href?: string;
  icon: IconType;
  external?: boolean;
}

const methods: ContactMethod[] = [
  { label: 'Address', value: contactInfo.address, href: contactInfo.mapUrl, icon: FiMapPin, external: true },
  { label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}`, icon: FiMail },
  { label: 'Phone', value: contactInfo.phoneDisplay, href: contactInfo.phoneHref, icon: FiPhone },
  { label: 'Hours', value: contactInfo.hours, icon: FiClock },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with QF Media in Cambodia for livestream production, videography, photography, studio rental, podcast & audio, and graphic design."
      />

      <PageHeader
        eyebrow="Get In Touch"
        title="LET'S BRING YOUR VISION TO LIFE."
        description="Whether you need livestreaming, photography, videography, studio production, or creative content, our team is ready to turn your ideas into impactful visual experiences. Tell us about your project, and let's create something remarkable together."
      />

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Contact methods */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {methods.map((method, i) => {
                  const inner = (
                    <>
                      <div className="flex items-start justify-between">
                        <span className="qf-icon-badge group-hover:border-lime/60 group-hover:bg-lime group-hover:text-background">
                          <method.icon aria-hidden="true" />
                        </span>
                        {method.href && (
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all duration-300 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-background">
                            <FiArrowUpRight aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <p className="mt-8 font-label text-xs font-semibold uppercase tracking-[0.22em] text-accent-glow">
                        {method.label}
                      </p>
                      <p className="mt-2 break-words font-display text-[1.45rem] leading-snug text-white">{method.value}</p>
                    </>
                  );

                  return (
                    <motion.div
                      key={method.label}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.7, delay: i * 0.08, ease }}
                    >
                      {method.href ? (
                        <a
                          href={method.href}
                          {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="qf-tile group block h-full"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="qf-tile group h-full">{inner}</div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
                className="qf-glass flex flex-wrap items-center gap-3 rounded-3xl p-5"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-background"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
              className="qf-panel group relative min-h-[380px] overflow-hidden lg:col-span-5"
            >
              <iframe
                title={`QF Technology location — ${contactInfo.address}`}
                src={contactInfo.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.8)_brightness(0.95)]"
              />

              {/* Address bar */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <div className="qf-glass pointer-events-auto flex items-center justify-between gap-3 rounded-2xl p-3 pl-4">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-lg text-background shadow-glow-lime">
                      <FiMapPin aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-glow">
                        QF Technology
                      </span>
                      <span className="block truncate text-sm text-white/85">{contactInfo.address}</span>
                    </span>
                  </span>
                  <a
                    href={contactInfo.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${contactInfo.address} in Google Maps`}
                    className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white/85 transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-background"
                  >
                    Open in Maps
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
