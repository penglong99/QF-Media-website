import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  viewfinder?: boolean;
  hoverLift?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  viewfinder = true,
  hoverLift = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -6 } : undefined}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`qf-glass group rounded-3xl p-7 transition-colors duration-500 hover:border-accent/50 sm:p-9 ${
        viewfinder ? 'qf-viewfinder' : ''
      } ${className}`}
    >
      {children}
      {viewfinder && <span className="vf-br" aria-hidden="true" />}
    </motion.div>
  );
}
