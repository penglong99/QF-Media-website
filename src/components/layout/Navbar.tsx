import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import { navItems } from '@/data/nav';
import { useScrolled } from '@/hooks/useScrolled';
import logo from '@/assets/QF Logo-02.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(30);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const floating = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-[110] px-3 pt-3 sm:px-4 sm:pt-4">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto max-w-[1400px] rounded-[1.75rem] border transition-all duration-500 ${
          floating
            ? 'border-white/10 bg-background/75 shadow-glass backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          className={`flex items-center justify-between px-5 transition-[height] duration-500 sm:px-8 lg:px-10 ${
            scrolled ? 'h-[4.25rem]' : 'h-20 lg:h-24'
          }`}
        >
          <Link to="/" aria-label="QF Media home" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <img
              src={logo}
              alt="QF Media"
              className={`w-auto invert transition-[height] duration-500 ${scrolled ? 'h-11' : 'h-14 lg:h-16'}`}
            />
          </Link>

          {/* Desktop nav — animated active pill */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative isolate block rounded-full px-5 py-2 font-label text-[16px] tracking-wide transition-colors duration-300 ${
                      isActive ? 'font-semibold text-white' : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-accent-deep shadow-glow-accent"
                        />
                      )}
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button to="/contact" variant="outline" icon={<FiArrowRight />} className="!px-5 !py-2.5">
              Start a Project
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="-mr-1 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-white transition-colors hover:bg-white/10 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? <FiX /> : <FiMenu />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl transition-colors ${
                          isActive ? 'bg-accent-deep text-white' : 'text-white/80 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                      <FiArrowRight className="text-base opacity-60" />
                    </NavLink>
                  </motion.div>
                ))}
                <div className="pt-4">
                  <Button to="/contact" variant="primary" className="w-full" onClick={() => setOpen(false)}>
                    Start a Project
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
