import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiCrosshair, FiMinus, FiPlus } from 'react-icons/fi';
import type { Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { contactInfo } from '@/data/contact';
import logo from '@/assets/QF Logo-02.png';

const START_ZOOM = 16;

const controlClass =
  'flex h-11 w-11 items-center justify-center text-lg text-white transition-colors duration-300 hover:bg-lime hover:text-background';

function Pin() {
  return (
    <div className="relative h-[112px] w-[88px] drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]">
      <svg viewBox="0 0 88 112" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M44 112C40 94 2 76 2 44a42 42 0 1 1 84 0c0 32-38 50-42 68Z" fill="#0b2a5c" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="44" cy="44" r="34" fill="#fff" />
      </svg>
      {/* Leaflet gives every svg z-index 200, so the logo has to sit above that */}
      <div className="absolute inset-x-0 top-[25px] z-[201] flex flex-col items-center" aria-hidden="true">
        {/* QF mark cropped from the logo file, which is used as a mask so it can be tinted navy */}
        <span className="relative block h-[26px] w-[44px] overflow-hidden">
          <span
            className="absolute -left-[8px] -top-[9px] h-[58px] w-[58px] bg-[#0b2a5c]"
            style={{ mask: `url("${logo}") center / contain no-repeat`, WebkitMask: `url("${logo}") center / contain no-repeat` }}
          />
        </span>
        <span className="mt-0.5 whitespace-nowrap font-label text-[10px] font-bold leading-none tracking-wide text-[#0b2a5c]">
          QF MEDIA
        </span>
      </div>
    </div>
  );
}

/** Draggable navy map. The QF Media pin is a real marker, so it stays on the location. */
export default function LocationMap() {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const [pinHost, setPinHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let observer: ResizeObserver | null = null;

    // Loaded on demand so other pages don't download the map library.
    import('leaflet')
      .then(({ default: L }) => {
        if (cancelled) return;
        const map = L.map(host, {
          center: contactInfo.coordinates,
          zoom: START_ZOOM,
          zoomControl: false,
          // Keep the mouse wheel for scrolling the page
          scrollWheelZoom: false,
        });
        mapRef.current = map;
        map.attributionControl.setPrefix(false);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        const marker = L.marker(contactInfo.coordinates, {
          icon: L.divIcon({ className: '', html: '', iconSize: [88, 112], iconAnchor: [44, 112] }),
          interactive: false,
          keyboard: false,
        }).addTo(map);
        setPinHost(marker.getElement() ?? null);

        observer = new ResizeObserver(() => map.invalidateSize());
        observer.observe(host);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      observer?.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      setPinHost(null);
    };
  }, []);

  return (
    <>
      {/* Maps tile brightness to navy shades: light land -> navy, dark text -> pale blue */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id="qf-map-navy" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.80 0.74 0.66 0.58 0.50 0.42 0.32 0.20 0.08 0.03 0.12" />
            <feFuncG type="table" tableValues="0.90 0.85 0.78 0.71 0.64 0.57 0.46 0.34 0.22 0.11 0.23" />
            <feFuncB type="table" tableValues="1.00 0.97 0.93 0.89 0.85 0.80 0.70 0.58 0.41 0.24 0.42" />
          </feComponentTransfer>
        </filter>
      </svg>
      <div
        ref={hostRef}
        role="region"
        aria-label={`Map of QF Media, ${contactInfo.address}`}
        className="qf-map absolute inset-0 isolate z-0"
      />
      {pinHost && createPortal(<Pin />, pinHost)}

      <div className="absolute right-5 top-5 z-10 flex flex-col divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/20 bg-[#071a38] shadow-glass">
        <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()} className={controlClass}>
          <FiPlus aria-hidden="true" />
        </button>
        <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()} className={controlClass}>
          <FiMinus aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Back to QF Media"
          onClick={() => mapRef.current?.setView(contactInfo.coordinates, START_ZOOM)}
          className={controlClass}
        >
          <FiCrosshair aria-hidden="true" />
        </button>
      </div>
    </>
  );
}