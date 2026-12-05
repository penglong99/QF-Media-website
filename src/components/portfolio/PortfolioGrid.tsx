import { AnimatePresence, motion } from 'framer-motion';
import PortfolioCard from './PortfolioCard';
import type { PortfolioItem } from '@/types';

interface PortfolioGridProps {
  items: PortfolioItem[];
  onOpen: (item: PortfolioItem) => void;
}

export default function PortfolioGrid({ items, onOpen }: PortfolioGridProps) {
  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-label text-sm tracking-[0.15em] text-white/40 uppercase">
          No projects in this category yet.
        </p>
      </div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <PortfolioCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
