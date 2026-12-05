/**
 * Decorative, non-interactive backgrounds for the cover and the invitation page.
 * Everything is drawn with SVG/CSS (no image files), and colours come from CSS
 * variables in styles.css (.backdrop-cover / .backdrop-page).
 */

type Variant = "cover" | "page";

export function Backdrop({ variant }: { variant: Variant }) {
  return (
    <div className={`backdrop backdrop-${variant}`} aria-hidden="true">
      <div className="backdrop-wash" />
      <div className="backdrop-jaali" />
      {variant === "cover" ? <CoverArch /> : <div className="backdrop-frame" />}
      <CornerFlourish className="backdrop-corner backdrop-corner-tl" />
      <CornerFlourish className="backdrop-corner backdrop-corner-tr" />
      <CornerFlourish className="backdrop-corner backdrop-corner-bl" />
      <CornerFlourish className="backdrop-corner backdrop-corner-br" />
      {variant === "cover" && <Twinkles />}
    </div>
  );
}

/* ---------- Mehndi-style corner vine ---------- */

function Flower({
  x,
  y,
  r,
  petals = 8,
  turn = 0,
}: {
  x: number;
  y: number;
  r: number;
  petals?: number;
  turn?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          className="fl-bloom"
          cx={0}
          cy={-r * 0.56}
          rx={r * 0.3}
          ry={r * 0.56}
          transform={`rotate(${(360 / petals) * i})`}
        />
      ))}
      <circle className="fl-center" r={r * 0.3} />
      <circle className="fl-dot" r={r * 0.11} />
    </g>
  );
}

function Leaf({
  x,
  y,
  rot,
  s = 1,
}: {
  x: number;
  y: number;
  rot: number;
  s?: number;
}) {
  return (
    <path
      className="fl-leaf"
      d="M0 0C5-7 15-8 24 0C15 8 5 7 0 0Z"
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
    />
  );
}

/** One vine running along the top edge; drawn again mirrored down the left edge. */
function Branch() {
  return (
    <g>
      <path className="fl-stem" d="M58 34C92 46 118 14 158 22S204 42 236 26" />
      <path
        className="fl-stem fl-thin"
        d="M112 30c7-13-3-20-10-15-6 4-2 11 3 9"
      />
      <path
        className="fl-stem fl-thin"
        d="M188 32c-2 11 8 16 13 10 4-5-1-10-5-7"
      />
      <Leaf x={74} y={40} rot={-150} s={0.9} />
      <Leaf x={92} y={38} rot={40} s={0.8} />
      <Leaf x={128} y={22} rot={-160} s={0.85} />
      <Leaf x={140} y={22} rot={25} s={0.75} />
      <Leaf x={176} y={30} rot={-145} s={0.7} />
      <Leaf x={208} y={34} rot={35} s={0.6} />
      <Flower x={158} y={22} r={10} petals={6} />
      <Flower x={236} y={26} r={6} petals={6} turn={20} />
      <circle className="fl-dot" cx={222} cy={18} r={1.8} />
      <circle className="fl-dot" cx={214} cy={14} r={1.3} />
      <circle className="fl-dot" cx={100} cy={52} r={1.6} />
    </g>
  );
}

function CornerFlourish({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 240 240" fill="none">
      <Branch />
      <g transform="matrix(0 1 1 0 0 0)">
        <Branch />
      </g>
      {/* paisley (buta) tucked between the two vines */}
      <path
        className="fl-leaf fl-paisley"
        d="M70 70c18-14 40-8 44 10 4 17-10 30-26 26-10-2-14-12-8-18 5-5 13-1 11 5"
        transform="translate(-6 -6)"
      />
      <Flower x={36} y={36} r={28} petals={10} />
      <Flower x={36} y={36} r={15} petals={10} turn={18} />
    </svg>
  );
}

/* ---------- Cover-only pieces ---------- */

function CoverArch() {
  // Stretches to frame the screen (legs at the edges, apex at the top); strokes keep their width.
  return (
    <svg
      className="backdrop-arch"
      viewBox="0 0 400 600"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M6 600V232C6 150 86 120 140 90C176 68 193 44 200 6C207 44 224 68 260 90C314 120 394 150 394 232V600"
      />
      <path
        className="arch-inner"
        vectorEffect="non-scaling-stroke"
        d="M18 600V236C18 160 96 132 148 102C180 83 194 62 200 30C206 62 220 83 252 102C304 132 382 160 382 236V600"
      />
    </svg>
  );
}

const twinkles = [
  { x: 14, y: 18, d: 0 },
  { x: 82, y: 14, d: 1.2 },
  { x: 90, y: 46, d: 2.1 },
  { x: 8, y: 58, d: 0.6 },
  { x: 22, y: 86, d: 1.7 },
  { x: 76, y: 82, d: 2.6 },
  { x: 52, y: 6, d: 3.1 },
  { x: 60, y: 94, d: 0.9 },
];

function Twinkles() {
  return (
    <>
      {twinkles.map((t, i) => (
        <svg
          key={i}
          className="backdrop-twinkle"
          viewBox="0 0 20 20"
          style={{ left: `${t.x}%`, top: `${t.y}%`, animationDelay: `${t.d}s` }}
        >
          <path d="M10 0C11 7 13 9 20 10 13 11 11 13 10 20 9 13 7 11 0 10 7 9 9 7 10 0Z" />
        </svg>
      ))}
    </>
  );
}
