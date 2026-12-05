import { Outlet } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import PageTransition from './PageTransition';
import { useScrollToTop } from '@/hooks/useScrollToTop';

/** Slow-drifting blurred light behind the whole site (GPU-cheap transforms only). */
function AnimatedBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[15%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full bg-deep/60 blur-[140px] animate-aurora-a" />
      <div className="absolute -bottom-[25%] -right-[15%] h-[60vmax] w-[60vmax] rounded-full bg-accent-deep/25 blur-[160px] animate-aurora-b" />
    </div>
  );
}

export default function Layout() {
  useScrollToTop();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate flex min-h-screen flex-col bg-background">
        <AnimatedBackdrop />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-background"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
