type CelebrateOptions = {
  subtle?: boolean;
  origin?: { x: number; y: number };
};

/** Maroon, crimson and gold, matching the royal theme. */
const colors = ["#7a2636", "#a8364a", "#5b1726", "#c9a24f", "#f1dca4"];

export async function celebrate(options: CelebrateOptions = {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { default: confetti } = await import("canvas-confetti");
  // Petal-shaped pieces, with round sparkles mixed in.
  const petal = confetti.shapeFromPath({
    path: "M0 0C6 -9 16 -9 20 0 16 9 6 9 0 0Z",
  });
  confetti({
    particleCount: options.subtle ? 18 : 110,
    spread: options.subtle ? 50 : 90,
    startVelocity: options.subtle ? 24 : 40,
    scalar: options.subtle ? 0.9 : 1.25,
    ticks: options.subtle ? 160 : 260,
    origin: options.origin ?? { y: 0.6 },
    colors,
    shapes: [petal, petal, "circle"],
    disableForReducedMotion: true,
  });
}
