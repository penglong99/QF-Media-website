import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiCamera, FiAperture } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import E0 from '@/assets/E0.jpg';
import E1 from '@/assets/E1.jpg';
import E2 from '@/assets/E2.jpg';
import E3 from '@/assets/E3.jpg';
import E4 from '@/assets/E4.jpg';
import E5 from '@/assets/E5.jpg';
import cameraImage from '@/assets/hero.jpg';
import workstationImage from '@/assets/P2.jpg';

interface EquipmentCard {
  name: string;
  description: string;
  image: string;
  badge?: string;
}

interface EquipmentCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: JSX.Element;
  items: EquipmentCard[];
}

const categories: EquipmentCategory[] = [
  {
    id: 'cameras-lenses',
    title: 'Cameras & Lenses',
    subtitle: 'Premium imaging gear for cinematic capture and polished storytelling.',
    icon: <FiCamera size={20} />,
    items: [
      { name: 'Sony FX3', description: 'Compact cinema camera with advanced low-light performance.', image: E0, badge: 'Cinema' },
      { name: 'Sony A7 IV', description: 'Hybrid full-frame mirrorless camera for photo and video.', image: E1, badge: 'Full Frame' },
      { name: 'Sony A6700', description: 'High-speed APS-C camera for versatile run-and-gun workflows.', image: E2, badge: 'APS-C' },
      { name: 'Sony 24-70mm GM II', description: 'Professional standard zoom with pristine sharpness.', image: E3, badge: 'G Master' },
      { name: 'Sony 70-200mm GM II', description: 'Telephoto zoom optimized for handheld and tripod use.', image: E4, badge: 'G Master' },
      { name: 'Sony 16-35mm GM', description: 'Wide-angle lens for dramatic landscapes and interiors.', image: E5, badge: 'G Master' },
      { name: 'Sigma 24-70mm', description: 'Fast standard zoom with excellent value and performance.', image: cameraImage, badge: 'Art Series' },
      { name: 'DJI RS4 Gimbal', description: 'Stabilized motion control for silky-smooth handheld footage.', image: cameraImage, badge: 'Stabilized' },
      { name: 'DJI Drone', description: 'Aerial capture with cinematic motion and precision control.', image: cameraImage, badge: 'Aerial' },
    ],
  },
  {
    id: 'other-equipment',
    title: 'Other Equipment',
    subtitle: 'Support gear and studio essentials that keep production running smoothly.',
    icon: <FiAperture size={20} />,
    items: [
      { name: 'LED Lighting', description: 'Color-calibrated fixtures for cinematic illumination.', image: workstationImage },
      { name: 'Softbox', description: 'Diffused light for flattering, polished portrait work.', image: workstationImage },
      { name: 'RGB Lights', description: 'Creative color accents for mood and atmosphere.', image: workstationImage },
      { name: 'Tripods', description: 'Reliable support for precise framing and stable capture.', image: workstationImage },
      { name: 'Monopods', description: 'Lightweight support for agile run-and-gun shooting.', image: workstationImage },
      { name: 'C Stands', description: 'Heavy-duty rigging for secure grip and accessory support.', image: workstationImage },
      { name: 'Teleprompter', description: 'Smooth presentation control for polished on-camera delivery.', image: workstationImage },
      { name: 'Live Streaming System', description: 'Broadcast-ready switcher and encoder for hybrid events.', image: workstationImage },
      { name: 'Editing Workstation', description: 'High-performance desktop for fast editing and grading.', image: workstationImage },
      { name: 'High-speed Storage', description: 'Fast and reliable media storage for large camera files.', image: workstationImage },
      { name: 'Batteries', description: 'Long-lasting power for extended field shoots.', image: workstationImage },
      { name: 'Camera Bags', description: 'Protective cases designed for gear, travel, and quick access.', image: workstationImage },
    ],
  },
];

interface DragState {
  activeId: string;
  startX: number;
  scrollLeft: number;
  dragging: boolean;
}

export default function Equipment() {
  const sliderRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [dragState, setDragState] = useState<DragState>({ activeId: '', startX: 0, scrollLeft: 0, dragging: false });

  const updateProgress = (index: number) => {
    const slider = sliderRefs.current[index];
    if (!slider) return;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const current = maxScroll > 0 ? (slider.scrollLeft / maxScroll) * 100 : 0;
    setProgress((prev) => ({ ...prev, [categories[index].id]: Math.min(100, Math.max(0, current)) }));
  };

  useEffect(() => {
    categories.forEach((_, index) => updateProgress(index));
  }, []);

  const handleArrow = (index: number, direction: number) => {
    const slider = sliderRefs.current[index];
    if (!slider) return;
    slider.scrollBy({ left: direction * slider.clientWidth * 0.75, behavior: 'smooth' });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>, index: number) => {
    // Touch devices already scroll natively; only enable drag-to-scroll for mouse
    if (event.pointerType !== 'mouse') return;
    const slider = sliderRefs.current[index];
    if (!slider) return;
    slider.setPointerCapture(event.pointerId);
    setDragState({ activeId: categories[index].id, startX: event.clientX, scrollLeft: slider.scrollLeft, dragging: true });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>, index: number) => {
    if (!dragState.dragging || dragState.activeId !== categories[index].id) return;
    const slider = sliderRefs.current[index];
    if (!slider) return;
    slider.scrollLeft = dragState.scrollLeft - (event.clientX - dragState.startX);
  };

  const handlePointerUp = () => {
    setDragState((current) => ({ ...current, dragging: false }));
  };

  return (
    <section className="py-24 lg:py-36 overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Equipment"
          title="PROFESSIONAL TOOLS. EXCEPTIONAL RESULTS."
          description="We invest in industry-standard equipment to ensure every project is delivered with outstanding quality, reliability, and professionalism."
          align="center"
        />

        <div className="mt-16 space-y-8">
          {categories.map((category, index) => {
            const isDragging = dragState.dragging && dragState.activeId === category.id;
            const value = progress[category.id] ?? 0;

            return (
              <div
                key={category.id}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/40 p-6 backdrop-blur-sm sm:p-9"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="qf-icon-badge">
                        {category.icon}
                      </span>
                      <h3 className="text-3xl text-white">{category.title}</h3>
                      <span className="rounded-full bg-lime px-2.5 py-0.5 font-label text-xs font-bold text-background">
                        {category.items.length}
                      </span>
                    </div>
                    <p className="qf-body mt-4 max-w-2xl text-base">{category.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleArrow(index, -1)}
                      disabled={value <= 0.5}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:border-lime hover:bg-lime hover:text-background disabled:pointer-events-none disabled:opacity-30"
                      aria-label={`Scroll ${category.title} left`}
                    >
                      <FiArrowLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleArrow(index, 1)}
                      disabled={value >= 99.5}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:border-lime hover:bg-lime hover:text-background disabled:pointer-events-none disabled:opacity-30"
                      aria-label={`Scroll ${category.title} right`}
                    >
                      <FiArrowRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="relative mt-10">
                  <div
                    className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0f2d3d] to-transparent transition-opacity sm:w-16 ${
                      value > 0.5 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0f2d3d] to-transparent transition-opacity sm:w-16 ${
                      value < 99.5 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div
                    ref={(el) => {
                      sliderRefs.current[index] = el;
                    }}
                    onScroll={() => updateProgress(index)}
                    onPointerDown={(event) => handlePointerDown(event, index)}
                    onPointerMove={(event) => handlePointerMove(event, index)}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className={`no-scrollbar flex snap-x gap-5 overflow-x-auto pb-3 select-none ${
                      isDragging ? 'cursor-grabbing' : 'cursor-grab snap-mandatory scroll-smooth'
                    }`}
                    style={{ WebkitOverflowScrolling: 'touch' }}
                  >
                    {category.items.map((item) => (
                      <motion.article
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="group w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-background/80 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow-accent sm:w-[290px]"
                      >
                        <div className="relative overflow-hidden bg-card">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="h-52 w-full object-cover transition duration-700 group-hover:scale-110"
                          />
                          {item.badge && (
                            <span className="absolute left-4 top-4 inline-flex rounded-full border border-white/10 bg-background/70 px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-lime backdrop-blur">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="p-5">
                          <h4 className="text-[1.4rem] leading-tight text-white">{item.name}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted/80">{item.description}</p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>

                <div className="mt-6 h-0.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-deep via-accent to-lime"
                    style={{ width: `${Math.max(value, 6)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
