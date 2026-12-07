const BODY = "#ae2a2e";
const DARK = "#131318";
const EDGE = "#cc6569";
const TYRE = "#17171d";
const RIM = "#33333c";
const HALO = "#141419";
const ACCENT = "#131318";
const INK = "#17171c";
const TRIM = "#c85a5e";

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={94} r={32} fill={TYRE} />
      <circle cx={cx} cy={94} r={27.5} fill="none" stroke={TRIM} strokeOpacity={0.95} strokeWidth={2.4} />
      <circle cx={cx} cy={94} r={23} fill="#212128" />
      <circle cx={cx} cy={94} r={18} fill={RIM} />
      {[0, 45, 90, 135].map((angle) => (
        <rect
          key={angle}
          x={cx - 1.2}
          y={83}
          width={2.4}
          height={22}
          rx={1.2}
          fill="#1b1b21"
          transform={`rotate(${angle} ${cx} 94)`}
        />
      ))}
      <circle cx={cx} cy={94} r={4.5} fill={DARK} />
    </g>
  );
}

export function F1Car({ width = 170 }: { width?: number }) {
  return (
    <svg
      viewBox="0 0 450 140"
      width={width}
      height={(width * 140) / 450}
      fill="none"
      aria-hidden="true"
    >
      <g stroke={INK} strokeWidth={3.4} strokeLinecap="round">
        <line x1="362" y1="86" x2="308" y2="78" />
        <line x1="362" y1="102" x2="306" y2="99" />
        <line x1="100" y1="86" x2="136" y2="80" />
        <line x1="100" y1="102" x2="134" y2="106" />
      </g>

      <path d="M26 15 h15 v56 h-15 a2 2 0 0 1 -2 -2 v-52 a2 2 0 0 1 2 -2 z" fill={BODY} />
      <path d="M41 30 L98 37 L98 44 L41 38 Z" fill={INK} />
      <path d="M41 16 L88 23 L88 29 L41 23 Z" fill={INK} />
      <path d="M41 23 L88 29 L41 29 Z" fill={ACCENT} fillOpacity={0.9} />
      <path d="M66 43 L75 43 L71 68 L62 68 Z" fill={INK} />
      <path d="M48 80 L94 78 L94 86 L48 88 Z" fill={INK} />

      <path d="M34 93 L74 107 L74 121 L34 121 Z" fill={INK} />
      <path d="M39 99 L69 110 L69 117 L39 117 Z" fill={DARK} fillOpacity={0.6} />

      <path
        d="M62 64 C98 58, 150 46, 176 31 L191 31 C203 41, 207 53, 208 63 L268 59 L300 71 L306 101 L300 105 L130 112 L58 114 L58 101 Z"
        fill={BODY}
      />

      <path
        d="M208 65 C180 62, 146 67, 124 77 L120 105 L208 101 Z"
        fill={INK}
      />
      <path d="M208 65 C180 62, 146 67, 124 77" stroke={TRIM} strokeOpacity={0.95} strokeWidth={2.8} fill="none" />
      <path d="M204 67 L208 67 L208 100 L204 100 Z" fill={DARK} />
      <path d="M62 64 C98 58, 150 46, 176 31" stroke={EDGE} strokeWidth={2} fill="none" />
      <ellipse cx="189" cy="38" rx="6" ry="8.5" transform="rotate(16 189 38)" fill={DARK} />

      <path
        d="M302 72 C338 78, 376 88, 402 96 L404 108 C372 104, 336 101, 302 101 Z"
        fill={INK}
      />
      <path d="M322 81 C350 87, 376 94, 394 99" stroke={TRIM} strokeOpacity={0.95} strokeWidth={3} fill="none" />

      <path d="M394 100 L408 101 L410 116 L394 116 Z" fill={INK} />
      <path d="M362 105 L410 108 L410 113 L362 110 Z" fill={INK} />
      <path d="M368 113 L412 116 L412 121 L368 118 Z" fill={INK} />
      <path d="M374 121 L414 123 L414 127 L374 126 Z" fill={ACCENT} fillOpacity={0.92} />
      <path d="M408 94 h12 a2 2 0 0 1 2 2 v31 h-16 v-31 a2 2 0 0 1 2 -2 z" fill={BODY} />

      <circle cx="236" cy="49" r="13.5" fill="#26262e" />
      <path d="M243 42 A13.5 13.5 0 0 1 246 54 L234 52 Z" fill={DARK} />
      <path d="M229 37 L244 37" stroke={TRIM} strokeWidth={2.6} strokeLinecap="round" />

      <path d="M279 43 C254 29, 216 35, 207 60" stroke={HALO} strokeWidth={6.5} fill="none" strokeLinecap="round" />
      <path d="M281 62 L278 43" stroke={HALO} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <path d="M256 57 L269 54 L270 59 L257 62 Z" fill={INK} />

      <Wheel cx={100} />
      <Wheel cx={362} />
    </svg>
  );
}
