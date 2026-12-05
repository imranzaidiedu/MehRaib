type CelebrateOptions = {
  subtle?: boolean;
  origin?: { x: number; y: number };
};

/** canvas-confetti accepts hex colors, while the design tokens use OKLCH. */
function oklchToHex(color: string): string {
  // The production CSS minifier rewrites "oklch(0.42 0.135 18)" as "oklch(42% .135 18)", so accept both.
  const match = color.match(/oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+(-?[\d.]+)/);
  if (!match) throw new Error(`Unsupported confetti color: ${color}`);
  const lightness = Number(match[1]) / (match[2] ? 100 : 1);
  const chroma = Number(match[3]);
  const hue = (Number(match[4]) * Math.PI) / 180;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${channels.map((channel) => {
    const gamma = channel > 0.0031308 ? 1.055 * channel ** (1 / 2.4) - 0.055 : 12.92 * channel;
    return Math.round(Math.min(1, Math.max(0, gamma)) * 255).toString(16).padStart(2, "0");
  }).join("")}`;
}

export async function celebrate(options: CelebrateOptions = {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { default: confetti } = await import("canvas-confetti");
  const styles = getComputedStyle(document.documentElement);
  const colors = ["--primary", "--secondary", "--accent"].map((token) => oklchToHex(styles.getPropertyValue(token).trim()));
  confetti({
    particleCount: options.subtle ? 16 : 90,
    spread: options.subtle ? 45 : 80,
    startVelocity: options.subtle ? 24 : 38,
    scalar: options.subtle ? 0.75 : 1,
    origin: options.origin ?? { y: 0.65 },
    colors,
    disableForReducedMotion: true,
  });
}
