import { motion } from 'framer-motion';
import { FiZoomIn } from 'react-icons/fi';
import type { PortfolioItem } from '@/types';

interface PortfolioCardProps {
  item: PortfolioItem;
  onOpen: (item: PortfolioItem) => void;
}

export default function PortfolioCard({ item, onOpen }: PortfolioCardProps) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onOpen(item)}
      className="qf-viewfinder group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 text-left"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 transition-opacity group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="font-label text-[10px] tracking-[0.25em] text-accent uppercase">{item.category}</span>
        <h3 className="mt-1.5 text-lg text-white leading-snug">{item.title}</h3>
        <p className="mt-1 text-xs text-white/45">{item.client} · {item.year}</p>
      </div>

      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
        <FiZoomIn size={15} />
      </div>

      <span className="vf-br" aria-hidden="true" />
    </motion.button>
  );
}
