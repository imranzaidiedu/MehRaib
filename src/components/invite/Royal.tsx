/**
 * Original SVG artwork for the royal ivory-and-gold theme: shared gradients, roses,
 * lanterns, palace, carved doors, satin bow, dividers, scroll rods and falling petals.
 * Gradient ids are defined once by <RoyalDefs /> and referenced document-wide.
 */
import type { CSSProperties, ReactNode } from "react";
import { invitation } from "@/config/invitation";

/* ---------- Shared gradients and patterns (render once) ---------- */

export function RoyalDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="mr-rose" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#d8737f" />
          <stop offset="0.45" stopColor="#a8364a" />
          <stop offset="0.8" stopColor="#7e1f31" />
          <stop offset="1" stopColor="#5e1424" />
        </radialGradient>
        <radialGradient id="mr-rose-deep" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#a8414f" />
          <stop offset="0.6" stopColor="#6b1a2a" />
          <stop offset="1" stopColor="#420b16" />
        </radialGradient>
        <linearGradient id="mr-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#93ab78" />
          <stop offset="1" stopColor="#4f7244" />
        </linearGradient>
        <linearGradient id="mr-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6524" />
          <stop offset="0.3" stopColor="#c9a24f" />
          <stop offset="0.5" stopColor="#f3dfa6" />
          <stop offset="0.7" stopColor="#c9a24f" />
          <stop offset="1" stopColor="#8a6524" />
        </linearGradient>
        <linearGradient id="mr-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="1" stopColor="#f1e4cd" />
        </linearGradient>
        <linearGradient id="mr-door" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe1c7" />
          <stop offset="0.55" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#f3e6cf" />
        </linearGradient>
        <linearGradient id="mr-satin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e3445" />
          <stop offset="0.3" stopColor="#6b1d2d" />
          <stop offset="0.5" stopColor="#b25566" />
          <stop offset="0.72" stopColor="#5e1726" />
          <stop offset="1" stopColor="#470f1c" />
        </linearGradient>
        <radialGradient id="mr-light" cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#fffef8" />
          <stop offset="0.45" stopColor="#fdf0d2" />
          <stop offset="1" stopColor="#ecd3a4" />
        </radialGradient>
        <radialGradient id="mr-flame" cx="50%" cy="55%" r="60%">
          <stop offset="0" stopColor="#fff7d9" />
          <stop offset="0.5" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#d98b3a" />
        </radialGradient>
        <linearGradient id="mr-taj-marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffefb" />
          <stop offset="0.6" stopColor="#fbf5ea" />
          <stop offset="1" stopColor="#efe4d1" />
        </linearGradient>
        <linearGradient id="mr-taj-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe4d2" />
          <stop offset="1" stopColor="#e4d6bf" />
        </linearGradient>
        <linearGradient id="mr-taj-cyl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6eee0" />
          <stop offset="0.35" stopColor="#fffefb" />
          <stop offset="0.75" stopColor="#f1e6d4" />
          <stop offset="1" stopColor="#ddccb0" />
        </linearGradient>
        <radialGradient id="mr-taj-dome" cx="34%" cy="34%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#fbf4e8" />
          <stop offset="0.8" stopColor="#ead9bd" />
          <stop offset="1" stopColor="#d9c3a0" />
        </radialGradient>
        <linearGradient id="mr-taj-niche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3d2b6" />
          <stop offset="1" stopColor="#f3e9d8" />
        </linearGradient>
        <linearGradient id="mr-taj-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdb58d" />
          <stop offset="1" stopColor="#e9dbc2" />
        </linearGradient>
        <radialGradient id="mr-taj-sky" cx="50%" cy="58%" r="55%">
          <stop offset="0" stopColor="#fff2d6" stopOpacity="1" />
          <stop offset="0.45" stopColor="#f8e1c0" stopOpacity="0.85" />
          <stop offset="0.75" stopColor="#f2d6ae" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f2d6ae" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mr-sandstone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c47a5f" />
          <stop offset="1" stopColor="#a35a45" />
        </linearGradient>
        <linearGradient id="mr-lawn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9fb886" stopOpacity="0" />
          <stop offset="0.18" stopColor="#9fb886" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#8fac78" />
          <stop offset="0.82" stopColor="#9fb886" stopOpacity="0.85" />
          <stop offset="1" stopColor="#9fb886" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mr-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1e7d8" />
          <stop offset="0.5" stopColor="#dfe6e2" />
          <stop offset="1" stopColor="#c9d8d8" />
        </linearGradient>
        <linearGradient id="mr-cypress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6f8f5e" />
          <stop offset="1" stopColor="#3f5c38" />
        </linearGradient>
        <filter id="mr-warm" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.71 0.45 0.11 0 0  0.2 0.88 0.1 0 0  0.16 0.31 0.55 0 0  0 0 0 1 0"
          />
        </filter>
        <linearGradient id="mr-door-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.96" />
          <stop offset="0.43" stopColor="#fdf0d2" stopOpacity="1" />
          <stop offset="0.56" stopColor="#fdf0d2" stopOpacity="0.4" />
          <stop offset="0.7" stopColor="#fdf0d2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mr-car-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9dcc4" />
          <stop offset="0.35" stopColor="#fffdf7" />
          <stop offset="0.7" stopColor="#f7eedd" />
          <stop offset="1" stopColor="#dccab0" />
        </linearGradient>
        <linearGradient id="mr-car-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d5560" />
          <stop offset="1" stopColor="#2f2a33" />
        </linearGradient>
        <pattern
          id="mr-jaali"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height="20" fill="#f4e9d5" />
          <path
            d="M10 1L13 7 19 10 13 13 10 19 7 13 1 10 7 7Z"
            fill="#fffaf0"
            stroke="#c8ad7c"
            strokeWidth="0.6"
          />
          <circle
            cx="10"
            cy="10"
            r="2"
            fill="none"
            stroke="#c8ad7c"
            strokeWidth="0.5"
          />
          <path
            d="M0 0l3.5 3.5M20 0l-3.5 3.5M0 20l3.5-3.5M20 20l-3.5-3.5"
            stroke="#c8ad7c"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
    </svg>
  );
}

/* ---------- Roses ---------- */

export function Rose({
  x,
  y,
  s = 1,
  deep = false,
  turn = 0,
}: {
  x: number;
  y: number;
  s?: number;
  deep?: boolean;
  turn?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <circle r="10" fill={deep ? "url(#mr-rose-deep)" : "url(#mr-rose)"} />
      <path
        d="M-8 2C-7-6 6-8 8 0 8 6 1 9-4 7"
        fill="none"
        stroke="#4a0c18"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M-4 1C-4-4 4-4 4 0 4 3 0 5-1.5 3"
        fill="none"
        stroke="#4a0c18"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M-1-0.5c1-2 3-1 2 1"
        fill="none"
        stroke="#3c0913"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M-9.5 3c2 5 7 7 12 6"
        fill="none"
        stroke="#e7a2ab"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
}

export function Leaf({
  x,
  y,
  rot = 0,
  s = 1,
}: {
  x: number;
  y: number;
  rot?: number;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C5-6 14-7 22 0 14 7 5 6 0 0Z" fill="url(#mr-leaf)" />
      <path d="M1 0H19" stroke="#e3ecd6" strokeWidth="0.6" opacity="0.7" />
    </g>
  );
}

export function Bud({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse rx="3.4" ry="5" fill="url(#mr-rose)" />
      <path d="M-3 2c1 4 5 4 6 0" fill="#6f8f5e" />
    </g>
  );
}

/** A lush corner cluster, drawn for the top-left corner (mirror with CSS for others). */
export function RoseCorner({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 60C30 52 52 30 60 4" stroke="#6f8f5e" strokeWidth="1.6" />
      <path
        d="M10 100C28 80 34 60 30 40M100 10C80 28 60 34 40 30"
        stroke="#6f8f5e"
        strokeWidth="1.2"
      />
      <Leaf x={40} y={52} rot={30} s={1.1} />
      <Leaf x={52} y={40} rot={60} s={1.1} />
      <Leaf x={20} y={70} rot={110} />
      <Leaf x={70} y={20} rot={-20} />
      <Leaf x={14} y={92} rot={80} s={0.8} />
      <Leaf x={92} y={14} rot={10} s={0.8} />
      <Leaf x={58} y={58} rot={45} s={0.9} />
      <Rose x={30} y={30} s={2.1} />
      <Rose x={62} y={22} s={1.3} deep turn={40} />
      <Rose x={22} y={62} s={1.3} deep turn={-30} />
      <Rose x={52} y={50} s={1.05} turn={90} />
      <Bud x={92} y={30} rot={70} />
      <Bud x={30} y={92} rot={-20} />
      <Bud x={78} y={44} rot={50} />
    </svg>
  );
}

/** A climbing vine with roses, drawn vertically (viewBox 60 x 1200); crops at the bottom. */
export function RoseVine({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const roses = [60, 160, 270, 380, 490, 600, 710, 820, 930, 1040, 1150];
  return (
    <svg
      className={className}
      viewBox="0 0 60 1200"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M20 0C40 50 6 90 26 140S10 230 30 280 8 380 28 430 12 530 26 600 8 690 28 740 10 840 30 890 8 990 28 1040 12 1140 26 1200"
        stroke="#6f8f5e"
        strokeWidth="2"
      />
      {roses.map((y, i) => (
        <g key={y}>
          <Leaf x={24} y={y - 18} rot={i % 2 ? 200 : -20} s={0.9} />
          <Leaf x={26} y={y + 16} rot={i % 2 ? 20 : 160} s={0.8} />
          <Rose
            x={i % 2 ? 18 : 30}
            y={y}
            s={i % 3 === 0 ? 1.5 : 1.15}
            deep={i % 2 === 1}
            turn={i * 40}
          />
          <Bud x={i % 2 ? 40 : 10} y={y + 36} rot={i % 2 ? 30 : -30} />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Lantern ---------- */

export function Lantern({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 60 170"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M30 0V34"
        stroke="#b08a46"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />
      <circle cx="30" cy="36" r="3" stroke="url(#mr-gold)" strokeWidth="1.6" />
      {/* cap */}
      <path
        d="M30 40C27 46 22 48 16 52H44C38 48 33 46 30 40Z"
        fill="url(#mr-gold)"
      />
      <path d="M12 52H48L44 60H16Z" fill="url(#mr-gold)" />
      {/* glass body */}
      <path
        d="M16 60H44L48 74V118L44 128H16L12 118V74Z"
        fill="url(#mr-flame)"
        className="lantern-glow"
      />
      <path
        d="M16 60H44L48 74V118L44 128H16L12 118V74Z"
        stroke="url(#mr-gold)"
        strokeWidth="2"
      />
      {/* arched window frames */}
      <path
        d="M20 122V84C20 76 25 72 30 68C35 72 40 76 40 84V122"
        stroke="url(#mr-gold)"
        strokeWidth="1.6"
      />
      <path d="M30 68V122M20 96H40" stroke="url(#mr-gold)" strokeWidth="0.9" />
      <path d="M12 74H48M12 118H48" stroke="url(#mr-gold)" strokeWidth="1.4" />
      {/* base */}
      <path d="M16 128H44L40 136H20Z" fill="url(#mr-gold)" />
      <path d="M24 136H36L33 146H27Z" fill="url(#mr-gold)" />
      <path d="M30 146V160" stroke="#c9a24f" strokeWidth="1.4" />
      <path
        d="M30 160C27 163 27 166 30 170 33 166 33 163 30 160Z"
        fill="#7a2636"
      />
    </svg>
  );
}

/* ---------- Taj Mahal with gardens and reflecting pool (viewBox 400 x 240) ---------- */

const LINE = "#c4ab7f";

/** Pointed (Mughal) arch outline inside a box. */
function archPath(x: number, y: number, w: number, h: number) {
  return `M${x} ${y + h}V${y + w * 0.62}C${x} ${y + w * 0.26} ${x + w * 0.34} ${y + w * 0.12} ${x + w / 2} ${y}C${x + w * 0.66} ${y + w * 0.12} ${x + w} ${y + w * 0.26} ${x + w} ${y + w * 0.62}V${y + h}Z`;
}

function Niche({
  x,
  y,
  w,
  h,
  deep = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  deep?: boolean;
}) {
  return (
    <g>
      <rect
        x={x - 2}
        y={y - 3}
        width={w + 4}
        height={h + 3}
        fill="none"
        stroke={LINE}
        strokeWidth="0.5"
        opacity="0.8"
      />
      <path
        d={archPath(x, y, w, h)}
        fill={deep ? "url(#mr-taj-deep)" : "url(#mr-taj-niche)"}
        stroke={LINE}
        strokeWidth="0.5"
      />
    </g>
  );
}

/** Small domed kiosk (chhatri). Base sits at y. */
function Chhatri({ cx, y, s = 1 }: { cx: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${y}) scale(${s})`}>
      <rect
        x="-9"
        y="-11"
        width="18"
        height="11"
        fill="url(#mr-taj-cyl)"
        stroke={LINE}
        strokeWidth="0.5"
      />
      <path d={archPath(-6.5, -9, 5, 9)} fill="url(#mr-taj-deep)" />
      <path d={archPath(1.5, -9, 5, 9)} fill="url(#mr-taj-deep)" />
      <rect
        x="-11.5"
        y="-13"
        width="23"
        height="2.2"
        fill="#fbf5ea"
        stroke={LINE}
        strokeWidth="0.5"
      />
      <path
        d="M-8.5-13C-13-17-11-22.5-5.5-24.5-2.8-25.5-1-26.5 0-29.5 1-26.5 2.8-25.5 5.5-24.5 11-22.5 13-17 8.5-13Z"
        fill="url(#mr-taj-dome)"
        stroke={LINE}
        strokeWidth="0.5"
      />
      <path d="M0-29.5V-35" stroke="#b8924a" strokeWidth="0.8" />
      <circle cy="-32" r="0.9" fill="#b8924a" />
    </g>
  );
}

/** Slender corner pinnacle (guldasta). Base sits at y. */
function Pinnacle({ x, y, h = 11 }: { x: number; y: number; h?: number }) {
  return (
    <g>
      <rect
        x={x - 1.3}
        y={y - h}
        width="2.6"
        height={h}
        fill="url(#mr-taj-cyl)"
        stroke={LINE}
        strokeWidth="0.4"
      />
      <path
        d={`M${x - 2} ${y - h}C${x - 2} ${y - h - 3} ${x} ${y - h - 3.5} ${x} ${y - h - 5.5}C${x} ${y - h - 3.5} ${x + 2} ${y - h - 3} ${x + 2} ${y - h}Z`}
        fill="url(#mr-taj-dome)"
        stroke={LINE}
        strokeWidth="0.4"
      />
    </g>
  );
}

/** Freestanding minaret with three balconies and a crowning chhatri. Base at y=198. */
function TajMinaret({ cx }: { cx: number }) {
  const base = 198;
  const top = 110;
  const shaft = `M${cx - 6} ${base}L${cx - 4.4} ${top}H${cx + 4.4}L${cx + 6} ${base}Z`;
  const widthAt = (y: number) => 4.4 + ((y - top) / (base - top)) * 1.6;
  return (
    <g>
      <path d={shaft} fill="url(#mr-taj-cyl)" stroke={LINE} strokeWidth="0.5" />
      {[176, 154, 132].map((y) => (
        <g key={y}>
          <rect
            x={cx - widthAt(y) - 2.6}
            y={y - 2.4}
            width={(widthAt(y) + 2.6) * 2}
            height="2.4"
            fill="#fbf5ea"
            stroke={LINE}
            strokeWidth="0.45"
          />
          <path
            d={`M${cx - widthAt(y) - 1.6} ${y}H${cx + widthAt(y) + 1.6}`}
            stroke="#cdb894"
            strokeWidth="1.2"
          />
        </g>
      ))}
      <rect
        x={cx - 7.2}
        y={top - 2.6}
        width="14.4"
        height="2.6"
        fill="#fbf5ea"
        stroke={LINE}
        strokeWidth="0.45"
      />
      <Chhatri cx={cx} y={top - 2.6} s={0.62} />
    </g>
  );
}

/** Red sandstone side hall (mosque / jawab) with three white domes. */
function SandstoneHall({ x }: { x: number }) {
  return (
    <g opacity="0.92">
      <rect x={x} y="184" width="56" height="24" fill="url(#mr-sandstone)" />
      <rect x={x} y="182" width="56" height="2.5" fill="#d79a80" />
      {[x + 8, x + 22, x + 34, x + 48].map((nx, i) => (
        <path
          key={i}
          d={archPath(nx - 4, 190, 8, 18 - (i === 1 || i === 2 ? 0 : 4))}
          fill="#8f4a38"
          stroke="#f3e2d4"
          strokeWidth="0.5"
        />
      ))}
      {[
        [x + 12, 6],
        [x + 28, 8.5],
        [x + 44, 6],
      ].map(([dx, r]) => (
        <g key={dx}>
          <path
            d={`M${dx! - r!} 182C${dx! - r! - 2} ${182 - r!} ${dx! - 2} ${182 - r! * 1.4} ${dx} ${182 - r! * 1.9}C${dx! + 2} ${182 - r! * 1.4} ${dx! + r! + 2} ${182 - r!} ${dx! + r!} 182Z`}
            fill="url(#mr-taj-dome)"
            stroke={LINE}
            strokeWidth="0.4"
          />
          <path
            d={`M${dx} ${182 - r! * 1.9}v-3`}
            stroke="#b8924a"
            strokeWidth="0.6"
          />
        </g>
      ))}
    </g>
  );
}

function Cypress({ x, base, h }: { x: number; base: number; h: number }) {
  const w = h * 0.2;
  return (
    <path
      d={`M${x} ${base - h}C${x + w * 0.9} ${base - h * 0.62} ${x + w} ${base - h * 0.18} ${x} ${base}C${x - w} ${base - h * 0.18} ${x - w * 0.9} ${base - h * 0.62} ${x} ${base - h}Z`}
      fill="url(#mr-cypress)"
    />
  );
}

/** The main dome silhouette, reused for its reflection in the pool. */
const DOME =
  "M178 93C166 86 161 71 169 60 177 49 193 44 200 33 207 44 223 49 231 60 239 71 234 86 222 93Z";

export function PalaceArt() {
  const cypressRows: [number, number, number][] = [
    [182, 216, 9],
    [175, 223, 13],
    [166, 232, 18],
    [154, 243, 24],
    [152, 214, 10],
    [140, 221, 14],
    [124, 230, 19],
    [104, 242, 26],
  ];
  return (
    <g>
      {/* sunset glow and a pair of birds */}
      <ellipse cx="200" cy="112" rx="196" ry="112" fill="url(#mr-taj-sky)" />
      <path
        d="M86 46q4-4 8 0q4-4 8 0M110 34q3-3 6 0q3-3 6 0"
        stroke="#b9927a"
        strokeWidth="0.8"
        fill="none"
        strokeLinecap="round"
      />

      <SandstoneHall x={10} />
      <SandstoneHall x={334} />

      {/* plinth with its arcade */}
      <rect
        x="64"
        y="196"
        width="272"
        height="16"
        fill="url(#mr-taj-marble)"
        stroke={LINE}
        strokeWidth="0.6"
      />
      <path d="M64 196H336" stroke="#fffdf8" strokeWidth="1" />
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d={archPath(70 + i * 10.2, 200, 5.5, 9)}
          fill="url(#mr-taj-niche)"
        />
      ))}

      <TajMinaret cx={84} />
      <TajMinaret cx={316} />

      {/* chhatris on the roof */}
      <Chhatri cx={155} y={112} />
      <Chhatri cx={245} y={112} />

      {/* drum and onion dome */}
      <rect
        x="178"
        y="91"
        width="44"
        height="21"
        fill="url(#mr-taj-cyl)"
        stroke={LINE}
        strokeWidth="0.5"
      />
      <path d="M178 95H222M178 99H222" stroke={LINE} strokeWidth="0.4" />
      <path d={DOME} fill="url(#mr-taj-dome)" stroke={LINE} strokeWidth="0.6" />
      <path
        d="M182 90C172 82 172 66 182 56"
        stroke="#fffefb"
        strokeWidth="1.6"
        fill="none"
        opacity="0.9"
        strokeLinecap="round"
      />
      <path
        d="M191 38C195 35 198 34 200 30 202 34 205 35 209 38"
        fill="#fbf5ea"
        stroke="#b8924a"
        strokeWidth="0.6"
      />
      <path d="M200 30V12" stroke="#b8924a" strokeWidth="1" />
      {[27, 22.5, 18].map((y, i) => (
        <ellipse
          key={y}
          cx="200"
          cy={y}
          rx={2.2 - i * 0.35}
          ry={1.6 - i * 0.2}
          fill="url(#mr-gold)"
        />
      ))}
      <path
        d="M197.6 12.5a2.6 2.6 0 1 0 4.8 0 2 2 0 1 1-4.8 0Z"
        fill="#b8924a"
      />

      {/* main mausoleum: chamfered corners, side bays, central pishtaq */}
      <rect
        x="130"
        y="112"
        width="140"
        height="84"
        fill="url(#mr-taj-marble)"
        stroke={LINE}
        strokeWidth="0.6"
      />
      <rect x="130" y="112" width="14" height="84" fill="url(#mr-taj-side)" />
      <rect x="256" y="112" width="14" height="84" fill="url(#mr-taj-side)" />
      <Niche x={133} y={121} w={8} h={28} />
      <Niche x={133} y={158} w={8} h={36} />
      <Niche x={259} y={121} w={8} h={28} />
      <Niche x={259} y={158} w={8} h={36} />
      <Niche x={149} y={120} w={24} h={31} />
      <Niche x={149} y={158} w={24} h={38} deep />
      <Niche x={227} y={120} w={24} h={31} />
      <Niche x={227} y={158} w={24} h={38} deep />
      <path d="M130 112H270" stroke="#fffdf8" strokeWidth="1.2" />
      <path
        d="M131 110.5H269"
        stroke={LINE}
        strokeWidth="1.4"
        strokeDasharray="1.2 1.6"
      />

      <rect
        x="178"
        y="102"
        width="44"
        height="94"
        fill="url(#mr-taj-marble)"
        stroke={LINE}
        strokeWidth="0.7"
      />
      <rect
        x="181.5"
        y="105.5"
        width="37"
        height="90.5"
        fill="none"
        stroke="#b8924a"
        strokeWidth="0.6"
        opacity="0.7"
      />
      <rect
        x="183.5"
        y="107.5"
        width="33"
        height="88.5"
        fill="none"
        stroke="#b8924a"
        strokeWidth="0.4"
        strokeDasharray="1.5 1"
        opacity="0.6"
      />
      <path
        d={archPath(186, 115, 28, 81)}
        fill="url(#mr-taj-deep)"
        stroke={LINE}
        strokeWidth="0.7"
      />
      <path
        d={archPath(195, 139, 10, 15)}
        fill="#d5c09a"
        stroke={LINE}
        strokeWidth="0.4"
      />
      <path
        d="M196 142.5H204M196 146H204M196 149.5H204M200 140V154"
        stroke="#efe3cf"
        strokeWidth="0.4"
      />
      <path
        d={archPath(193, 160, 14, 36)}
        fill="#bfa47a"
        stroke={LINE}
        strokeWidth="0.5"
      />
      <path
        d="M178 101H222"
        stroke={LINE}
        strokeWidth="1.6"
        strokeDasharray="1.2 1.6"
      />

      <Pinnacle x={130} y={110} h={10} />
      <Pinnacle x={270} y={110} h={10} />
      <Pinnacle x={178} y={100} h={12} />
      <Pinnacle x={222} y={100} h={12} />

      {/* lawns, reflecting pool, reflection and cypress avenues */}
      <rect x="0" y="210" width="400" height="30" fill="url(#mr-lawn)" />
      <path d="M163 240L185 213H215L237 240Z" fill="#f6efe2" />
      <path d="M167 240L187 214.5H213L233 240Z" fill="url(#mr-water)" />
      <g opacity="0.32" transform="translate(0 233) scale(1 -0.2)">
        <path d={DOME} fill="#fffdf8" />
        <rect x="178" y="91" width="44" height="21" fill="#fffdf8" />
      </g>
      <path
        d="M184 222H199M203 226H218M180 232H194M206 235H222"
        stroke="#fffdf8"
        strokeWidth="0.7"
        opacity="0.8"
        strokeLinecap="round"
      />
      {cypressRows.map(([x, base, h]) => (
        <g key={`${x}-${base}`}>
          <Cypress x={x} base={base} h={h} />
          <Cypress x={400 - x} base={base} h={h} />
        </g>
      ))}
    </g>
  );
}

export function Palace({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 240"
      fill="none"
      aria-hidden="true"
    >
      <PalaceArt />
    </svg>
  );
}

/* ---------- Carved palace doors (cover) ---------- */

const LEAF = "M0 560V180C0 118 56 92 98 66C128 47 144 26 150 0V560Z";
const LEAF_JAALI = "M16 410V192C16 138 66 114 106 88C130 72 142 56 146 38V410Z";

export function DoorLeaf({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 150 560"
      className="block h-full w-full overflow-visible"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <path
        d={LEAF}
        fill="url(#mr-door)"
        stroke="url(#mr-gold)"
        strokeWidth="3"
      />
      <path
        d={LEAF_JAALI}
        fill="url(#mr-jaali)"
        stroke="#c9a24f"
        strokeWidth="1.4"
      />
      <path
        d="M24 402V196C24 146 70 124 108 98C128 84 138 70 142 56"
        fill="none"
        stroke="#e8d6b4"
        strokeWidth="1"
      />
      <rect
        x="18"
        y="426"
        width="114"
        height="118"
        rx="6"
        fill="none"
        stroke="#c9a24f"
        strokeWidth="1.4"
      />
      <rect
        x="28"
        y="436"
        width="94"
        height="98"
        rx="4"
        fill="url(#mr-jaali)"
        stroke="#d9c39a"
        strokeWidth="1"
      />
      <circle
        cx="75"
        cy="485"
        r="14"
        fill="#fffaf0"
        stroke="#c9a24f"
        strokeWidth="1.2"
      />
      <Rose x={75} y={485} s={0.9} />
      {/* satin ribbon half (moves with the door) */}
      <rect x="0" y="286" width="150" height="26" fill="url(#mr-satin)" />
      <path
        d="M0 287H150M0 311H150"
        stroke="#c9a24f"
        strokeWidth="0.8"
        opacity="0.6"
      />
      {/* handle */}
      <circle
        cx="134"
        cy="362"
        r="7.5"
        fill="none"
        stroke="url(#mr-gold)"
        strokeWidth="2.6"
      />
      <circle cx="134" cy="352" r="2.6" fill="url(#mr-gold)" />
      <path d="M149 0V560" stroke="#d6bf92" strokeWidth="1.5" />
    </svg>
  );
}

/** Arch frame around the doors, with the light and palace that appear when they open. */
export function DoorArch() {
  const opening =
    "M50 620V240C50 178 106 152 148 126C178 107 194 86 200 60C206 86 222 107 252 126C294 152 350 178 350 240V620Z";
  return (
    <svg
      className="door-arch"
      viewBox="0 0 400 640"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 640V230H24V640ZM376 640V230H400V640Z"
        fill="url(#mr-ivory)"
        stroke="#c9a24f"
        strokeWidth="1.2"
      />
      <path d="M-4 222H28V234H-4ZM372 222H404V234H372Z" fill="url(#mr-gold)" />
      <path
        d="M24 640V236C24 160 92 132 136 104C170 82 191 56 200 26C209 56 230 82 264 104C308 132 376 160 376 236V640Z"
        fill="url(#mr-ivory)"
        stroke="url(#mr-gold)"
        strokeWidth="2.5"
      />
      <path
        d="M37 640V238C37 169 99 142 142 115C174 95 192 71 200 43C208 71 226 95 258 115C301 142 363 169 363 238V640"
        stroke="#c9a24f"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="0 9"
      />
      <g className="door-light">
        <path d={opening} fill="url(#mr-light)" />
        <clipPath id="mr-door-clip">
          <path d={opening} />
        </clipPath>
        <g clipPath="url(#mr-door-clip)">
          <image
            href={invitation.tajPhoto.src}
            x="-60"
            y="292"
            width="520"
            height="342"
            preserveAspectRatio="xMidYMid slice"
            filter="url(#mr-warm)"
          />
          <path d={opening} fill="url(#mr-door-haze)" />
        </g>
        <path
          d="M50 620V560C120 548 280 548 350 560V620Z"
          fill="#9db48a"
          opacity="0.5"
        />
      </g>
      <path d={opening} stroke="url(#mr-gold)" strokeWidth="2.5" />
      <path
        d="M190 28C190 16 200 12 200 0C200 12 210 16 210 28Z"
        fill="url(#mr-gold)"
      />
    </svg>
  );
}

/** Roses draped over the arch (drawn in the arch's 400 x 640 space). */
export function ArchGarland() {
  return (
    <svg
      className="door-garland"
      viewBox="0 0 400 640"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 240C60 160 130 130 170 80M360 240C340 160 270 130 230 80"
        stroke="#6f8f5e"
        strokeWidth="2"
      />
      {[
        [196, 34, 2.3, 0],
        [170, 56, 1.6, 1],
        [228, 52, 1.7, 1],
        [140, 96, 1.5, 0],
        [262, 98, 1.5, 0],
        [100, 126, 1.3, 1],
        [300, 128, 1.3, 1],
        [58, 176, 1.5, 0],
        [342, 178, 1.5, 0],
        [30, 236, 1.8, 1],
        [370, 238, 1.8, 1],
      ].map(([x, y, s, deep], i) => (
        <g key={i}>
          <Leaf x={x! - 4} y={y! + 10} rot={i % 2 ? 140 : 30} s={0.9} />
          <Leaf x={x! + 4} y={y! - 8} rot={i % 2 ? -40 : -150} s={0.8} />
          <Rose x={x!} y={y!} s={s!} deep={deep === 1} turn={i * 33} />
        </g>
      ))}
      <Bud x={214} y={20} rot={30} />
      <Bud x={182} y={22} rot={-30} />
      {[300, 360, 420, 480, 540].map((y, i) => (
        <g key={y}>
          <Rose
            x={i % 2 ? 18 : 10}
            y={y}
            s={1.2}
            deep={i % 2 === 0}
            turn={i * 50}
          />
          <Rose
            x={i % 2 ? 382 : 390}
            y={y + 20}
            s={1.2}
            deep={i % 2 === 1}
            turn={i * 50}
          />
          <Leaf x={14} y={y + 18} rot={70} s={0.8} />
          <Leaf x={386} y={y + 38} rot={110} s={0.8} />
        </g>
      ))}
    </svg>
  );
}

export function Bow() {
  return (
    <svg
      viewBox="0 0 140 120"
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M70 52C52 22 18 14 10 30 4 44 20 66 70 60Z"
        fill="url(#mr-satin)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <path
        d="M70 52C88 22 122 14 130 30 136 44 120 66 70 60Z"
        fill="url(#mr-satin)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <path
        d="M24 32C34 30 52 40 64 52M116 32C106 30 88 40 76 52"
        stroke="#d68e9a"
        strokeWidth="1.4"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M64 60C58 78 50 98 40 116L54 112 60 120C64 100 68 80 70 62Z"
        fill="url(#mr-satin)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <path
        d="M76 60C82 78 90 98 100 116L86 112 80 120C76 100 72 80 70 62Z"
        fill="url(#mr-satin)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <rect
        x="61"
        y="46"
        width="18"
        height="18"
        rx="6"
        fill="url(#mr-satin)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ---------- Vintage wedding car, seen from above (drawn facing up) ---------- */

export function WeddingCar({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 84"
      fill="none"
      aria-hidden="true"
    >
      {/* trailing ribbons */}
      <path
        className="car-ribbon"
        d="M15 76c-2 3 1 5-1 8M25 76c2 3-1 5 1 8"
        stroke="#7a2636"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* wheels */}
      {[
        [2.5, 12],
        [32.5, 12],
        [2.5, 54],
        [32.5, 54],
      ].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="5"
          height="13"
          rx="2"
          fill="#3a2a24"
        />
      ))}
      {/* body */}
      <path
        d="M20 2C29 2 33 5 33.5 12 34 22 34 50 33.5 66 33 74 29 77 20 77S7 74 6.5 66C6 50 6 22 6.5 12 7 5 11 2 20 2Z"
        fill="url(#mr-car-body)"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <path d="M20 4V28" stroke="#c9a24f" strokeWidth="0.5" opacity="0.8" />
      <path
        d="M9 9C9 6 12 4 15 4M31 9C31 6 28 4 25 4"
        stroke="#c9a24f"
        strokeWidth="0.6"
      />
      {/* headlights, mirrors, tail lights */}
      <circle cx="11.5" cy="4.6" r="1.6" fill="url(#mr-gold)" />
      <circle cx="28.5" cy="4.6" r="1.6" fill="url(#mr-gold)" />
      <ellipse
        cx="4.6"
        cy="31"
        rx="1.8"
        ry="1.2"
        fill="#e9dcc4"
        stroke="#c9a24f"
        strokeWidth="0.5"
      />
      <ellipse
        cx="35.4"
        cy="31"
        rx="1.8"
        ry="1.2"
        fill="#e9dcc4"
        stroke="#c9a24f"
        strokeWidth="0.5"
      />
      <rect x="9.5" y="74.5" width="4" height="1.6" rx="0.8" fill="#8e2436" />
      <rect x="26.5" y="74.5" width="4" height="1.6" rx="0.8" fill="#8e2436" />
      {/* windscreen, roof, rear window */}
      <path
        d="M10 39L12 30.5H28L30 39Z"
        fill="url(#mr-car-glass)"
        stroke="#c9a24f"
        strokeWidth="0.6"
      />
      <path d="M13 32L19 31.5" stroke="#fff" strokeWidth="0.6" opacity="0.35" />
      <rect
        x="10"
        y="39"
        width="20"
        height="17"
        rx="2.5"
        fill="#f4eadb"
        stroke="#c9a24f"
        strokeWidth="0.6"
      />
      <path d="M12 47.5H28" stroke="#e2d2b6" strokeWidth="0.6" />
      <path
        d="M11 56H29L27 62H13Z"
        fill="url(#mr-car-glass)"
        stroke="#c9a24f"
        strokeWidth="0.6"
      />
      <rect
        x="15"
        y="67"
        width="10"
        height="4.2"
        rx="1"
        fill="#fffaf1"
        stroke="#c9a24f"
        strokeWidth="0.4"
      />
      <path
        d="M16.5 69.1H23.5"
        stroke="#7a2636"
        strokeWidth="0.6"
        strokeDasharray="1 0.6"
      />
      {/* wedding ribbon from the mirrors to a bow on the bonnet */}
      <path
        d="M5.5 31L20 9M34.5 31L20 9"
        stroke="#7a2636"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 9C16 6 13 7 14 9.5 15 11.5 18 10.5 20 9ZM20 9C24 6 27 7 26 9.5 25 11.5 22 10.5 20 9Z"
        fill="#8e3445"
        stroke="#c9a24f"
        strokeWidth="0.4"
      />
      {/* roses on the bonnet */}
      <Leaf x={13} y={19} rot={200} s={0.32} />
      <Leaf x={27} y={19} rot={-20} s={0.32} />
      <Leaf x={20} y={23} rot={90} s={0.3} />
      <Rose x={16} y={18} s={0.36} deep />
      <Rose x={24} y={18} s={0.36} deep />
      <Rose x={20} y={17} s={0.46} />
    </svg>
  );
}

/* ---------- Dove ---------- */

export function Dove({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 64 40"
      aria-hidden="true"
    >
      <path
        d="M4 24C12 20 20 20 26 23 29 15 36 6 50 3 43 10 40 16 39 22 46 21 54 22 60 26 51 27 44 28 38 28 34 33 24 35 14 31 10 29 6 27 4 24Z"
        fill="#fffdf8"
        stroke="#c9a24f"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="25" r="0.9" fill="#6b2433" />
      <path d="M4 24l-3 1 3 1" fill="#d9a46a" />
    </svg>
  );
}

/* ---------- Dividers, scroll rods, valance ---------- */

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 12H94M146 12H236" stroke="url(#mr-gold)" strokeWidth="1.2" />
      <path
        d="M94 12C102 4 110 4 114 12 110 20 102 20 94 12ZM146 12C138 4 130 4 126 12 130 20 138 20 146 12Z"
        stroke="#c9a24f"
        strokeWidth="1"
      />
      <path d="M120 2L127 12 120 22 113 12Z" fill="url(#mr-gold)" />
      <circle cx="120" cy="12" r="2" fill="#fffaf0" />
      <circle cx="4" cy="12" r="2" fill="#c9a24f" />
      <circle cx="236" cy="12" r="2" fill="#c9a24f" />
    </svg>
  );
}

export function ScrollRod({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 28"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <rect x="14" y="6" width="372" height="16" rx="8" fill="url(#mr-gold)" />
      <path d="M20 10H380" stroke="#fbeec8" strokeWidth="1.4" opacity="0.8" />
      <ellipse cx="10" cy="14" rx="10" ry="12" fill="url(#mr-gold)" />
      <ellipse cx="390" cy="14" rx="10" ry="12" fill="url(#mr-gold)" />
    </svg>
  );
}

/** Parchment card with gold rods top and bottom. */
export function ScrollCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative px-2 ${className}`}>
      <ScrollRod className="relative z-10 block h-6 w-full" />
      <div className="scroll-paper -my-3 px-6 py-10 sm:px-10">{children}</div>
      <ScrollRod className="relative z-10 block h-6 w-full" />
    </div>
  );
}

export function Valance({ className = "" }: { className?: string }) {
  return <div className={`valance ${className}`} aria-hidden="true" />;
}

/* ---------- Falling rose petals ---------- */

const petals = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 10 + ((i * 7) % 9),
  duration: 11 + ((i * 5) % 8),
  delay: -((i * 3.7) % 16),
  sway: 30 + ((i * 13) % 50),
  hue: i % 3,
}));

export function FallingPetals({ className = "" }: { className?: string }) {
  return (
    <div className={`falling-petals ${className}`} aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className={`petal petal-${p.hue}`}
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 0.8}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--sway": `${p.sway}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
