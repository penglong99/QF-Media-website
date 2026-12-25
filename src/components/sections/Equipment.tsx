import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FiAperture, FiArrowLeft, FiArrowRight, FiCamera, FiMic, FiSun } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import sonyFx3 from '@/assets/equipment/sony-fx3.webp';
import sonyA7iv from '@/assets/equipment/sony-a7-iv.webp';
import sonyA7cii from '@/assets/equipment/sony-a7c-ii.webp';
import sony1635 from '@/assets/equipment/sony-16-35mm.webp';
import sony2470 from '@/assets/equipment/sony-24-70mm.webp';
import sony70200 from '@/assets/equipment/sony-70-200mm-f4.webp';
import rodecaster from '@/assets/equipment/rodecaster-pro-ii.webp';
import podmic from '@/assets/equipment/rode-podmic-usb.webp';
import larkM2 from '@/assets/equipment/hollyland-lark-m2.webp';
import zoomH6 from '@/assets/equipment/zoom-h6essential.webp';
import godoxLp1200r from '@/assets/equipment/godox-lp1200r.webp';
import godoxLa600r from '@/assets/equipment/godox-la600r.webp';
import godoxLa300r from '@/assets/equipment/godox-la300r.webp';
import godoxLa300bi from '@/assets/equipment/godox-la300bi.webp';
import amaranF22c from '@/assets/equipment/amaran-f22c.webp';
import godoxTl120 from '@/assets/equipment/godox-tl120.webp';
import godoxV860 from '@/assets/equipment/godox-v860.webp';
import djiAir3s from '@/assets/equipment/dji-air-3s.webp';
import djiRs5 from '@/assets/equipment/dji-rs-5.webp';
import atemMiniPro from '@/assets/equipment/atem-mini-pro.webp';
import solidcom from '@/assets/equipment/hollyland-solidcom-c1-pro.webp';

interface EquipmentCard {
  name: string;
  description: string;
  image: string;
  badge?: string;
  quantity?: number;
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
    subtitle: 'Full-frame Sony cameras and lenses for cinematic video and sharp photography.',
    icon: <FiCamera size={20} />,
    items: [
      { name: 'Sony FX3 Cinema Camera', description: 'Compact full-frame cinema camera with strong low-light performance.', image: sonyFx3, badge: 'Cinema' },
      { name: 'Sony A7 IV', description: 'Full-frame hybrid camera for both photo and video.', image: sonyA7iv, badge: 'Full Frame', quantity: 3 },
      { name: 'Sony A7C II', description: 'Full-frame quality in a small body for fast-moving shoots.', image: sonyA7cii, badge: 'Full Frame' },
      { name: 'Sony 16–35mm Lens', description: 'Wide-angle zoom for venues, stages, and interiors.', image: sony1635, badge: 'Wide' },
      { name: 'Sony 24–70mm Lens', description: 'Versatile standard zoom for events and interviews.', image: sony2470, badge: 'Standard' },
      { name: 'Sony FE 70–200mm F4 Macro G OSS II Lens', description: 'Stabilized telephoto zoom for distant moments and close-up detail.', image: sony70200, badge: 'Telephoto' },
    ],
  },
  {
    id: 'audio',
    title: 'Audio',
    subtitle: 'Clear, dependable sound for podcasts, interviews, and live events.',
    icon: <FiMic size={20} />,
    items: [
      { name: 'RØDECaster Pro II Audio Mixer', description: 'All-in-one audio production console for podcasts and livestreams.', image: rodecaster, badge: 'Mixer' },
      { name: 'RØDE PodMic USB', description: 'Dynamic broadcast microphone for rich, focused voice.', image: podmic, badge: 'Microphone', quantity: 3 },
      { name: 'Hollyland Lark M2 Wireless Microphone', description: 'Tiny clip-on wireless microphones for interviews on the move.', image: larkM2, badge: 'Wireless' },
      { name: 'Zoom H6essential Recorder', description: 'Portable multitrack recorder with 32-bit float recording.', image: zoomH6, badge: 'Recorder' },
    ],
  },
  {
    id: 'lighting',
    title: 'Lighting',
    subtitle: 'Studio and location lighting to shape every scene.',
    icon: <FiSun size={20} />,
    items: [
      { name: 'Godox Litemons LP1200R RGB Light Panel', description: 'Soft, even panel light with full RGB color control.', image: godoxLp1200r, badge: 'RGB', quantity: 2 },
      { name: 'Godox LA600R LED Light', description: 'High-output RGB key light for large sets and stages.', image: godoxLa600r, badge: 'RGB' },
      { name: 'Godox LA300R LED Light', description: 'Powerful RGB light for studio and location work.', image: godoxLa300r, badge: 'RGB' },
      { name: 'Godox Litemons LA300Bi Bi-Color LED Light', description: 'Adjustable warm-to-cool light for natural skin tones.', image: godoxLa300bi, badge: 'Bi-Color' },
      { name: 'Amaran F22c RGB Flexible Light Mat', description: 'Thin, flexible light mat that fits into tight spaces.', image: amaranF22c, badge: 'Flexible' },
      { name: 'Godox TL120 RGB Tube Light', description: 'Color tube light for accents, backgrounds, and creative looks.', image: godoxTl120, badge: 'RGB' },
      { name: 'Godox V860 Camera Flash', description: 'Fast on-camera flash for events and portraits.', image: godoxV860, badge: 'Flash' },
    ],
  },
  {
    id: 'other-equipment',
    title: 'Other Equipment',
    subtitle: 'Aerial, stabilization, live switching, and crew communication.',
    icon: <FiAperture size={20} />,
    items: [
      { name: 'DJI Air 3S Drone', description: 'Dual-camera drone for smooth cinematic aerial footage.', image: djiAir3s, badge: 'Aerial' },
      { name: 'DJI RS 5 Gimbal', description: 'Camera stabilizer for smooth handheld movement.', image: djiRs5, badge: 'Stabilizer', quantity: 2 },
      { name: 'Blackmagic ATEM Mini Pro Switcher', description: 'Live multi-camera switcher for streaming and recording.', image: atemMiniPro, badge: 'Live' },
      { name: 'Hollyland Solidcom C1 Pro-6S Wireless Intercom', description: 'Six-person wireless headset system that keeps the crew in sync.', image: solidcom, badge: 'Intercom' },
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
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071a38] p-6 sm:p-9"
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
                    className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#071a38] to-transparent transition-opacity sm:w-16 ${
                      value > 0.5 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#071a38] to-transparent transition-opacity sm:w-16 ${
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
                        className="group w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-[#040f24] transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow-accent sm:w-[290px]"
                      >
                        <div className="relative overflow-hidden bg-[#040f24]">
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
                          {item.quantity && (
                            <span className="absolute right-4 top-4 inline-flex rounded-full bg-lime px-2.5 py-1 font-label text-xs font-bold text-background">
                              ×{item.quantity}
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
