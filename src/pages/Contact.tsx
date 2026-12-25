import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaTelegramPlane } from 'react-icons/fa';
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/layout/PageHeader';
import LocationMap from '@/components/ui/LocationMap';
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
  { label: 'Phone', value: contactInfo.phoneDisplay, href: contactInfo.phoneHref, icon: FiPhone },
  { label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}`, icon: FiMail },
  { label: 'Address', value: contactInfo.address, href: contactInfo.mapUrl, icon: FiMapPin, external: true },
  { label: 'Hours', value: contactInfo.hours, icon: FiClock },
];

const telegramUrl = socialLinks.find((social) => social.name === 'Telegram')?.url;

const ease = [0.22, 1, 0.36, 1] as const;

/** Cambodia is UTC+7 all year, so this is right wherever the visitor is. */
function isOpenNow() {
  const hour = (new Date().getUTCHours() + 7) % 24;
  return hour >= contactInfo.openHour && hour < contactInfo.closeHour;
}

function OpenStatus() {
  const [open, setOpen] = useState(isOpenNow);

  useEffect(() => {
    const timer = window.setInterval(() => setOpen(isOpenNow()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        open ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-white/15 bg-white/5 text-white/70'
      }`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-white/40'}`} />
      {open ? 'Open now' : 'Closed now'}
    </span>
  );
}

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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease }}
            className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-white/10 bg-[#071a38] shadow-glass sm:rounded-[2.5rem] lg:grid-cols-12"
          >
            {/* Details */}
            <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <h2 className="text-4xl leading-tight text-white sm:text-5xl">Talk to our team</h2>
              <p className="qf-body mt-3 max-w-md">Call or message us, and tell us about your event or project.</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={contactInfo.phoneHref}
                  className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-lime px-6 font-semibold text-background transition-colors duration-300 hover:bg-lime-soft"
                >
                  <FiPhone aria-hidden="true" className="text-lg" />
                  Call us
                </a>
                {telegramUrl && (
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 items-center justify-center gap-3 rounded-2xl border border-white/20 px-6 font-semibold text-white transition-colors duration-300 hover:border-lime hover:text-lime"
                  >
                    <FaTelegramPlane aria-hidden="true" className="text-lg" />
                    Message on Telegram
                  </a>
                )}
              </div>

              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {methods.map((method) => {
                  const row = (
                    <>
                      <span className="qf-icon-badge">
                        <method.icon aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 basis-[60%] sm:basis-0">
                        <span className="block text-sm text-muted/80">{method.label}</span>
                        <span className="mt-0.5 block break-words text-base font-medium leading-snug text-white transition-colors duration-300 group-hover:text-lime sm:text-lg">
                          {method.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={method.label}>
                      {method.href ? (
                        <a
                          href={method.href}
                          {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="group flex items-center gap-3 py-4 sm:gap-4"
                        >
                          {row}
                          <FiArrowUpRight
                            aria-hidden="true"
                            className="shrink-0 text-xl text-white/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                          />
                        </a>
                      ) : (
                        <div className="flex flex-wrap items-center gap-3 py-4 sm:gap-4">
                          {row}
                          <span className="ml-[60px] sm:ml-0"><OpenStatus /></span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="text-sm text-muted/80">Follow us</p>
                <ul className="flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/85 transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-background"
                      >
                        <social.icon aria-hidden="true" />
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map */}
            <div className="relative isolate min-h-[420px] border-t border-white/10 lg:col-span-5 lg:border-l lg:border-t-0">
              <LocationMap />

              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-x-5 bottom-9 z-10 flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-[#071a38] font-semibold text-white shadow-glass transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-background"
              >
                Open in Maps
                <FiArrowUpRight aria-hidden="true" className="text-lg" />
              </a>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}