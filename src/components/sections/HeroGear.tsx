import type { PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import cameraImg from '@/assets/gear/camera.webp';
import lensImg from '@/assets/gear/lens.webp';
import gimbalImg from '@/assets/gear/gimbal.webp';
import audioImg from '@/assets/gear/audio.webp';
import lightingImg from '@/assets/gear/lighting.webp';

const ease = [0.22, 1, 0.36, 1] as const;

interface Satellite {
  name: string;
  tag: string;
  image: string;
  /** Position inside the square stage (percentages) */
  className: string;
  /** Parallax depth multiplier */
  depth: number;
  /** Float animation timing */
  floatDuration: number;
  floatDelay: number;
}

const satellites: Satellite[] = [
  {
    name: 'Sony 70-200mm GM II',
    tag: 'G Master',
    image: lensImg,
    className: '-left-[3%] top-[3%]',
    depth: 26,
    floatDuration: 6,
    floatDelay: 0,
  },
  {
    name: 'DJI RS4 Gimbal',
    tag: 'Stabilized',
    image: gimbalImg,
    className: '-right-[3%] top-[20%]',
    depth: 34,
    floatDuration: 7,
    floatDelay: 0.8,
  },
  {
    name: 'Podcast & Audio',
    tag: 'Studio',
    image: audioImg,
    className: '-left-[5%] bottom-[25%]',
    depth: 30,
    floatDuration: 6.5,
    floatDelay: 1.6,
  },
  {
    name: 'LED Lighting',
    tag: 'Lighting',
    image: lightingImg,
    className: '-bottom-[3%] right-0',
    depth: 22,
    floatDuration: 7.5,
    floatDelay: 0.4,
  },
];

/** Lens focus-ring tick marks drawn around the central camera. */
function TickRing() {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {ticks.map((i) => {
        const long = i % 6 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1={long ? 2 : 4}
            x2="100"
            y2="9"
            stroke={long ? 'rgba(56,189,248,0.85)' : 'rgba(255,255,255,0.28)'}
            strokeWidth={long ? 1 : 0.6}
            transform={`rotate(${i * 5} 100 100)`}
          />
        );
      })}
    </svg>
  );
}

function SatelliteCard({
  item,
  index,
  mx,
  my,
}: {
  item: Satellite;
  index: number;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(mx, (v) => v * item.depth);
  const y = useTransform(my, (v) => v * item.depth);

  return (
    <motion.div style={{ x, y }} className={`absolute z-20 ${item.className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9 + index * 0.15, ease }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: item.floatDuration, delay: item.floatDelay, repeat: Infinity, ease: 'easeInOut' }}
          className="qf-glass group flex items-center gap-2.5 rounded-2xl p-1.5 transition-colors duration-300 hover:border-lime/60 sm:p-2 sm:pr-3.5"
        >
          <span className="relative block h-12 w-16 overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
            <img
              src={item.image}
              alt={item.name}
              loading="eager"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block whitespace-nowrap font-label text-[13px] font-semibold leading-tight text-white">
              {item.name}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.15em] text-lime">
              <span className="h-1 w-1 rounded-full bg-lime" />
              {item.tag}
            </span>
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Animated hero composition: the main camera framed like a lens with rotating focus rings,
 * surrounded by floating equipment cards that react to the pointer with parallax depth.
 */
export default function HeroGear() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const centerX = useTransform(mx, (v) => v * -10);
  const centerY = useTransform(my, (v) => v * -10);
  const tiltX = useTransform(my, (v) => v * -6);
  const tiltY = useTransform(mx, (v) => v * 6);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto aspect-square w-full max-w-[560px] [perspective:1200px]"
    >
      {/* Spotlight glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-accent-deep/50 blur-[80px] animate-pulse-glow"
      />

      {/* Outer dashed orbit with travelling light */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease }}
        className="absolute inset-[6%]"
      >
        <div className="h-full w-full rounded-full border border-dashed border-white/15 animate-[spin_60s_linear_infinite]">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_16px_4px_rgba(56,189,248,0.7)]" />
        </div>
      </motion.div>

      {/* Second orbit, counter-rotating */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.45, ease }}
        className="absolute inset-[15%]"
      >
        <div className="h-full w-full rounded-full border border-white/10 animate-[spin_40s_linear_infinite_reverse]">
          <span className="absolute bottom-[14%] right-[14%] h-1.5 w-1.5 rounded-full bg-accent-glow shadow-[0_0_10px_2px_rgba(124,200,240,0.8)]" />
        </div>
      </motion.div>

      {/* Central camera "lens" */}
      <motion.div
        style={{ x: centerX, y: centerY, rotateX: tiltX, rotateY: tiltY }}
        className="absolute inset-[21%] z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.3, delay: 0.5, ease }}
          className="relative h-full w-full"
        >
          {/* Focus-ring ticks */}
          <div className="absolute -inset-[9%] animate-[spin_90s_linear_infinite]">
            <TickRing />
          </div>

          {/* Lens barrel */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-full w-full rounded-full bg-gradient-to-br from-white/25 via-white/5 to-accent-deep/40 p-[3px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_60px_-10px_rgba(56,189,248,0.45)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-full bg-black ring-1 ring-white/10">
              <img
                src={cameraImg}
                alt="Sony A7 IV full-frame camera with 24-105mm G lens"
                className="h-full w-full scale-[1.12] object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.18]"
              />
              {/* Glass reflection sweep */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.14)_48%,transparent_60%)] bg-[length:250%_100%] animate-[shine_6s_ease-in-out_infinite]"
              />
              <div aria-hidden="true" className="absolute inset-0 rounded-full pointer-events-none shadow-[inset_0_0_30px_6px_rgba(0,0,0,0.55)]" />
            </div>
          </motion.div>

          {/* Name chip */}
          <motion.div
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            transition={{ duration: 0.7, delay: 1.4, ease }}
            className="absolute -bottom-3 left-1/2 whitespace-nowrap rounded-full border border-white/15 bg-background/80 px-4 py-1.5 font-label text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:text-[13px]"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 align-middle shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
            Sony A7 IV · Full Frame
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating equipment cards */}
      {satellites.map((item, i) => (
        <SatelliteCard key={item.name} item={item} index={i} mx={mx} my={my} />
      ))}
    </div>
  );
}
