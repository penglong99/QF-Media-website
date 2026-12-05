import { motion } from 'framer-motion';
import type { PortfolioCategory } from '@/types';

interface CategoryFilterProps {
  categories: PortfolioCategory[];
  active: PortfolioCategory | 'All';
  onChange: (category: PortfolioCategory | 'All') => void;
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  const all: (PortfolioCategory | 'All')[] = ['All', ...categories];

  return (
    <div className="flex flex-wrap gap-3">
      {all.map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`relative rounded-full px-5 py-2.5 font-label text-xs tracking-[0.15em] uppercase transition-colors ${
              isActive ? 'text-background' : 'text-white/60 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
