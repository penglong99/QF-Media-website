import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import { navItems } from '@/data/nav';
import { services } from '@/data/services';
import { socialLinks } from '@/data/social';
import { contactInfo } from '@/data/contact';
import logo from '@/assets/QF Logo-02.png';

const headingClass = 'font-label text-sm font-semibold uppercase tracking-[0.22em] text-white';
const linkClass =
  'group inline-flex items-center gap-1.5 text-[15px] text-muted/80 transition-colors duration-300 hover:text-lime';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="p-2 sm:p-4">
      <div className="qf-panel">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-deep/25 blur-[140px]" />
        </div>

        <Container className="relative pb-10 pt-16 sm:pt-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4">
              <Link to="/" aria-label="QF Media home" className="inline-block">
                <img src={logo} alt="QF Media" className="h-16 w-auto invert" />
              </Link>
              <p className="qf-body mt-5 max-w-xs text-[15px]">
                Creating impactful visual experiences through premium livestreaming, photography, videography, studio rental, Podcast and graphic design packages.
              
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-background"
                  >
                    <social.icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="col-span-1 md:col-span-2">
              <h4 className={headingClass}>Site</h4>
              <ul className="mt-6 space-y-3.5">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkClass}>
                      <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="col-span-1 md:col-span-3">
              <h4 className={headingClass}>Services</h4>
              <ul className="mt-6 space-y-3.5">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link to={`/services#${service.id}`} className={linkClass}>
                      <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" />
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-2 md:col-span-3">
              <h4 className={headingClass}>Contact</h4>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3 text-[15px] text-muted/80">
                  <FiMapPin className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>{contactInfo.address}</span>
                </li>
                <li className="flex items-start gap-3 text-[15px] text-muted/80">
                  <FiMail className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <a href={`mailto:${contactInfo.email}`} className="break-all transition-colors hover:text-lime">
                    {contactInfo.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-[15px] text-muted/80">
                  <FiPhone className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <a href={contactInfo.phoneHref} className="transition-colors hover:text-lime">
                    {contactInfo.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-[15px] text-muted/80">
                  <FiClock className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span>{contactInfo.hours}</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 font-label text-[15px] font-semibold text-background transition-all duration-300 hover:bg-lime-soft hover:shadow-glow-lime"
              >
                Start a project
                <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="font-label text-sm tracking-wide text-white/45">© {year} QF Media. All rights reserved.</p>
            <p className="font-label text-sm tracking-wide text-white/45">Proudly Crafted in Cambodia</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
