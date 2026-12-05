import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { celebrate } from "@/lib/confetti";

export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-direction={from}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

const pieces = [
  { x: 5, y: 12, size: 9, delay: -2, duration: 8 },
  { x: 16, y: 68, size: 6, delay: -5, duration: 10 },
  { x: 28, y: 28, size: 8, delay: -7, duration: 12 },
  { x: 43, y: 82, size: 5, delay: -3, duration: 9 },
  { x: 58, y: 15, size: 7, delay: -8, duration: 11 },
  { x: 72, y: 58, size: 9, delay: -4, duration: 13 },
  { x: 86, y: 24, size: 6, delay: -6, duration: 8 },
  { x: 94, y: 76, size: 8, delay: -1, duration: 12 },
];

export function ScrollAmbience() {
  const drift = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thresholds = [0.3, 0.6, 0.85];
    const fired = new Set<number>();
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      drift.current?.style.setProperty("--scroll-drift", `${Math.min(y * 0.055, 90)}px`);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? y / available : 0;
      thresholds.forEach((threshold, index) => {
        if (progress >= threshold && !fired.has(threshold)) {
          fired.add(threshold);
          void celebrate({ subtle: true, origin: { x: index % 2 ? 0.85 : 0.15, y: 0.8 } });
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={drift} className="ambient-drift" aria-hidden="true">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className={`ambient-piece ${index % 2 ? "ambient-piece-green" : ""}`}
          style={{
            "--piece-x": `${piece.x}%`,
            "--piece-y": `${piece.y}%`,
            "--piece-size": `${piece.size}px`,
            "--piece-delay": `${piece.delay}s`,
            "--piece-duration": `${piece.duration}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
