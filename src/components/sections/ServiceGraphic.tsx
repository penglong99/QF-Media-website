import type { ReactNode } from 'react';

/** Line drawings for the service cards. All motion lives in index.css (.qf-sg-*). */

function Drawing({ width, children }: { width: number; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${width} 176`}
      // Wide drawings run off the card's sides on phones; the small ones always fit whole
      preserveAspectRatio={width > 280 ? 'xMidYMid slice' : 'xMidYMid meet'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-full w-full"
    >
      {children}
    </svg>
  );
}

/** Three cameras on a switcher: the live one lights up in turn */
function Livestream() {
  const shots = [
    // Close-up, two people, wide stage
    <path key="close" d="M50 24a13 13 0 1 1 0 26a13 13 0 1 1 0-26M22 74c2-14 13-20 28-20s26 6 28 20" />,
    <path key="two" d="M34 30a9 9 0 1 1 0 18a9 9 0 1 1 0-18M66 30a9 9 0 1 1 0 18a9 9 0 1 1 0-18M15 74c1-13 8-19 19-19s15 6 16 19c1-13 5-19 16-19s18 6 19 19" />,
    <path key="wide" d="M14 60h72M24 60V22h52v38M50 36a4 4 0 1 1 0 8a4 4 0 1 1 0-8M44 60c0-8 2-12 6-12s6 4 6 12" />,
  ];
  return (
    <Drawing width={640}>
      {shots.map((shot, i) => (
        <g key={i} transform={`translate(${158 + i * 112} 51)`}>
          <rect width="100" height="74" rx="10" opacity="0.4" />
          <g opacity="0.65">{shot}</g>
          <g className="qf-sg-live" style={{ animationDelay: `${i * 2 - 6}s` }}>
            <rect width="100" height="74" rx="10" fill="currentColor" fillOpacity="0.18" strokeWidth="3" />
            <circle cx="87" cy="13" r="4" fill="currentColor" stroke="none" />
          </g>
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="qf-sg-wave" style={{ animationDelay: `${i * 0.35}s` }}>
          <path d={`M${126 - i * 26} ${64 - i * 14}q${-18 - i * 5} ${24 + i * 14} 0 ${48 + i * 28}`} />
          <path d={`M${514 + i * 26} ${64 - i * 14}q${18 + i * 5} ${24 + i * 14} 0 ${48 + i * 28}`} />
        </g>
      ))}
    </Drawing>
  );
}

/** Editing timeline with a travelling playhead */
function Videography() {
  const clips = [
    [30, 52, 74], [110, 52, 46], [162, 52, 88],
    [30, 86, 40], [76, 86, 96], [178, 86, 72],
    [54, 120, 120], [180, 120, 48],
  ];
  return (
    <Drawing width={280}>
      <path d="M30 36h220" opacity="0.4" strokeDasharray="1 10" />
      {clips.map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="26" rx="6" fill="currentColor" fillOpacity={i % 3 === 1 ? 0.4 : 0.1} opacity="0.75" />
      ))}
      <g className="qf-sg-playhead text-white">
        <path d="M30 34v120" />
        <path d="M23 24h14v8l-7 8l-7-8z" fill="currentColor" />
      </g>
    </Drawing>
  );
}

/** Portrait in a viewfinder that hunts for focus, then fires */
function Photography() {
  return (
    <Drawing width={280}>
      <g opacity="0.75">
        <circle cx="140" cy="76" r="22" />
        <path d="M94 142c3-24 20-34 46-34s43 10 46 34" />
      </g>
      <path
        className="qf-sg-focus text-white"
        d="M64 46V36a8 8 0 0 1 8-8h12M196 28h12a8 8 0 0 1 8 8v10M216 132v10a8 8 0 0 1-8 8h-12M84 150H72a8 8 0 0 1-8-8v-10"
      />
      <rect className="qf-sg-flash" x="64" y="28" width="152" height="122" rx="8" fill="#fff" stroke="none" />
    </Drawing>
  );
}

/** Two softboxes lighting a paper backdrop */
function Studio() {
  return (
    <Drawing width={280}>
      <path d="M96 28h88M102 28v92c0 14-8 22-24 26h124c-16-4-24-12-24-26V28" opacity="0.5" />
      <path className="qf-sg-light" d="M66 42l74 40v62l-90-66z" fill="currentColor" stroke="none" />
      <path className="qf-sg-light" d="M214 42l-74 40v62l90-66z" fill="currentColor" stroke="none" />
      <path d="M66 42L50 78L30 62L38 44zM42 72v78M30 154l12-14l12 14" />
      <path d="M214 42l16 36l20-16l-8-18zM238 72v78M226 154l12-14l12 14" />
      <path d="M126 146v-26h28v26M122 120h36" opacity="0.85" />
    </Drawing>
  );
}

/** Voice waveform */
function Podcast() {
  const levels = [18, 34, 26, 54, 80, 46, 66, 104, 72, 112, 60, 88, 44, 70, 38, 52, 24, 32, 16];
  return (
    <Drawing width={280}>
      {levels.map((level, i) => (
        <path
          key={i}
          className="qf-sg-bar"
          strokeWidth="5"
          style={{ animationDelay: `${-((i * 7) % 11) * 0.17}s` }}
          d={`M${32 + i * 12} ${88 - level / 2}v${level}`}
        />
      ))}
    </Drawing>
  );
}

/** Pen-tool curve that draws itself between its anchor points */
function GraphicDesign() {
  const curve = 'M20 128C80 128 100 48 172 48S264 128 320 128S396 48 468 48S560 128 620 128';
  const anchors = [[172, 48], [320, 128], [468, 48]];
  return (
    <Drawing width={640}>
      <path d={curve} opacity="0.3" strokeDasharray="2 8" />
      <path d={curve} pathLength={1} strokeWidth="4" className="qf-sg-draw" />
      <g opacity="0.7">
        <path d="M118 48h108M264 128h112M414 48h108" />
        {[[118, 48], [226, 48], [264, 128], [376, 128], [414, 48], [522, 48]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="currentColor" />
        ))}
      </g>
      {anchors.map(([x, y]) => (
        <rect key={x} x={x - 7} y={y - 7} width="14" height="14" rx="2" fill="#0b2a5c" className="text-white" />
      ))}
    </Drawing>
  );
}

const graphics: Record<string, () => JSX.Element> = {
  'livestream-production': Livestream,
  videography: Videography,
  photography: Photography,
  'studio-rental': Studio,
  'podcast-audio': Podcast,
  'graphic-design': GraphicDesign,
};

export default function ServiceGraphic({ id }: { id: string }) {
  const Graphic = graphics[id];
  return Graphic ? <Graphic /> : null;
}