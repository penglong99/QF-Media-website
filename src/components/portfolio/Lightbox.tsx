import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { PortfolioItem } from '@/types';

interface LightboxProps {
  items: PortfolioItem[];
  activeId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export default function Lightbox({ items, activeId, onClose, onNavigate }: LightboxProps) {
  const index = items.findIndex((item) => item.id === activeId);
  const current = index >= 0 ? items[index] : null;

  const goNext = () => {
    if (index < 0) return;
    onNavigate(items[(index + 1) % items.length].id);
  };

  const goPrev = () => {
    if (index < 0) return;
    onNavigate(items[(index - 1 + items.length) % items.length].id);
  };

  useEffect(() => {
    if (!current) return;

    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md px-4 py-10"
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent"
          >
            <FiX size={18} />
          </button>

          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent sm:left-6"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent sm:right-6"
          >
            <FiChevronRight size={18} />
          </button>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl"
          >
            <div className="qf-viewfinder overflow-hidden rounded-2xl border border-white/10 bg-card">
              <img
                src={current.image}
                alt={current.title}
                className="max-h-[60vh] w-full object-cover"
              />
              <span className="vf-br" aria-hidden="true" />
            </div>
            <div className="mt-5 flex flex-col gap-2 px-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-label text-[10px] tracking-[0.25em] text-accent uppercase">
                  {current.category} · {current.year}
                </span>
                <h3 className="mt-1 text-2xl text-white">{current.title}</h3>
                <p className="mt-1 text-sm text-white/55">{current.client}</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-4 max-w-2xl px-1 text-sm leading-relaxed text-white/55">{current.description}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
