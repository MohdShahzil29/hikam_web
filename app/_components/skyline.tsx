// The mosque skyline of the app's Next Prayer card, drawn from a few shapes

// An onion dome with its finial, standing on `y`
const dome = (x: number, y: number, w: number, h: number) =>
  `M${x - w / 2} ${y}C${x - w * 0.64} ${y - h * 0.5} ${x - w * 0.16} ${y - h * 0.72} ${x} ${y - h}` +
  `C${x + w * 0.16} ${y - h * 0.72} ${x + w * 0.64} ${y - h * 0.5} ${x + w / 2} ${y}Z` +
  `M${x - 1.5} ${y - h + 6}V${y - h - 16}H${x + 1.5}V${y - h + 6}Z`;

const block = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

// A minaret with a balcony and a small dome, standing on `y`
const minaret = (x: number, y: number, w: number, h: number) =>
  block(x - w / 2, y - h, w, h) + block(x - w * 0.9, y - h * 0.74, w * 1.8, 5) + block(x - w * 0.8, y - h, w * 1.6, 5) + dome(x, y - h, w * 1.1, w * 1.7);

// A pointed arch window
const arch = (x: number, y: number, w: number, h: number) =>
  `M${x - w / 2} ${y}v${-h * 0.6}Q${x - w / 2} ${y - h * 0.85} ${x} ${y - h}Q${x + w / 2} ${y - h * 0.85} ${x + w / 2} ${y - h * 0.6}V${y}Z`;

const FAR = [
  block(0, 268, 1600, 60),
  block(180, 210, 260, 70), dome(310, 212, 150, 110), dome(212, 212, 56, 42), dome(408, 212, 56, 42), minaret(160, 280, 16, 200), minaret(460, 280, 16, 200),
  block(900, 190, 420, 90), dome(1110, 192, 220, 160), dome(955, 192, 80, 60), dome(1265, 192, 80, 60), minaret(870, 280, 20, 262), minaret(1350, 280, 20, 262),
  block(620, 236, 130, 40), dome(685, 238, 80, 58), minaret(1520, 280, 14, 150), block(1440, 244, 60, 40),
].join("");

// Kept low from 900 to 1360, where the hero's phone stands behind it
const NEAR = [
  "M0 200V150Q400 128 800 146T1600 138V200Z",
  block(40, 96, 190, 70), dome(135, 98, 104, 74), minaret(24, 160, 12, 130), minaret(246, 160, 12, 130),
  block(330, 124, 90, 40), dome(375, 126, 50, 34), block(440, 134, 70, 30),
  block(620, 118, 150, 50), dome(695, 120, 78, 56), minaret(604, 160, 10, 104),
  block(860, 132, 90, 40), dome(905, 134, 46, 32), block(1010, 138, 120, 30), dome(1070, 140, 44, 26), block(1190, 134, 90, 30),
  block(1410, 104, 170, 60), dome(1495, 106, 100, 70), dome(1428, 106, 34, 26), dome(1562, 106, 34, 26), minaret(1392, 160, 12, 130),
].join("");

const WINDOWS = [
  ...[70, 102, 135, 168, 200].map((x) => arch(x, 136, 12, 24)),
  ...[352, 398].map((x) => arch(x, 146, 9, 14)),
  ...[648, 680, 712, 744].map((x) => arch(x, 142, 10, 17)),
  ...[884, 926].map((x) => arch(x, 146, 8, 11)),
  ...[1433, 1464, 1495, 1526, 1557].map((x) => arch(x, 136, 11, 21)),
].join("");

const base = "absolute overflow-visible bottom-0 left-1/2 w-[max(108%,900px)] max-w-none -translate-x-1/2";

export function FarSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 300" className={`${base} ${className}`} aria-hidden>
      <path d={FAR} fill="currentColor" />
    </svg>
  );
}

export function NearSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 180" className={`${base} ${className}`} aria-hidden>
      <path d={NEAR} fill="currentColor" />
    </svg>
  );
}

// Lamps in the windows, laid exactly over NearSkyline
export function LitWindows({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 180" className={`${base} text-gold ${className}`} aria-hidden>
      <path d={WINDOWS} fill="currentColor" />
    </svg>
  );
}

// Four-point stars, as in the app's night sky: x, y (% of the sky) and size. They keep clear of where
// headlines sit.
const STARS = [
  [4, 18, 9], [12, 11, 6], [21, 14, 7], [30, 10, 5], [38, 16, 8], [47, 11, 6], [55, 17, 5], [62, 12, 8],
  [57, 34, 6], [79, 12, 6], [85, 27, 9], [92, 14, 6], [95, 38, 8], [97, 20, 5], [3, 44, 6], [58, 56, 5], [93, 58, 5],
];

export function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      {STARS.map(([x, y, s]) => (
        <svg key={`${x}-${y}`} viewBox="0 0 10 10" className="absolute text-cream max-lg:odd:hidden" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s }}>
          <path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

export function Moon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M62 8A44 44 0 1 0 92 66 36 36 0 0 1 62 8Z" fill="#f6e3b0" />
    </svg>
  );
}
