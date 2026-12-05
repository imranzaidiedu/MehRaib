import { useEffect, useRef, type ReactNode } from "react";
import { WeddingCar } from "./Royal";

/**
 * Vertical gold road beside the event cards. The wedding car drives along it as the
 * guest scrolls, facing down while they scroll down and turning to face up when they
 * scroll back up.
 */
export function EventTimeline({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const road = wrap.current;
    const carEl = car.current;
    if (!road || !carEl) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = road.getBoundingClientRect();
      const carHeight = carEl.offsetHeight;
      const travel = Math.max(0, box.height - carHeight);
      // The car follows a point a little below the middle of the screen.
      const anchor = window.innerHeight * 0.55 - carHeight / 2;
      const progress = travel
        ? Math.min(1, Math.max(0, (anchor - box.top) / travel))
        : 0;
      carEl.style.setProperty("--car-y", `${Math.round(progress * travel)}px`);

      const y = window.scrollY;
      if (Math.abs(y - lastY) > 3) {
        carEl.dataset["facing"] = y > lastY ? "down" : "up";
        lastY = y;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrap} className="timeline">
      <div className="timeline-road" aria-hidden="true">
        <div ref={car} className="timeline-car" data-facing="down">
          <WeddingCar />
        </div>
      </div>
      {children}
    </div>
  );
}
