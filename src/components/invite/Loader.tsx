import { useEffect, useRef, useState } from "react";
import { invitation } from "@/config/invitation";
import { GoldDivider } from "./Royal";

/** True once web fonts and the page have loaded (or after a short safety timeout). */
export function useAssetsReady(timeoutMs = 3500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setReady(true);
      }
    };
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    void Promise.all([loaded, document.fonts?.ready ?? Promise.resolve()]).then(
      finish,
    );
    const timer = window.setTimeout(finish, timeoutMs);
    return () => window.clearTimeout(timer);
  }, [timeoutMs]);
  return ready;
}

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Opening screen with a gold progress ring; calls onDone after it fades out. */
export function Loader({
  ready,
  onDone,
}: {
  ready: boolean;
  onDone: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const start = performance.now();
    let value = 0;
    let frame = 0;
    let finished = false;
    const tick = (now: number) => {
      const elapsed = now - start;
      const target =
        readyRef.current && elapsed > (reduced ? 200 : 1200)
          ? 100
          : Math.min(88, (elapsed / 1400) * 88);
      value = Math.min(100, value + Math.max(0.4, (target - value) * 0.09));
      if (value > target) value = target;
      setProgress(Math.round(value));
      if (value >= 100 && !finished) {
        finished = true;
        window.setTimeout(() => setLeaving(true), 250);
        window.setTimeout(() => doneRef.current(), reduced ? 300 : 950);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`royal-loader ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="relative grid size-40 place-items-center">
        <svg
          className="absolute inset-0 size-full -rotate-90"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="#c9a24f"
            strokeOpacity="0.2"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="url(#mr-gold)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
          />
        </svg>
        <svg
          className="loader-orbit absolute -inset-3 size-[calc(100%+1.5rem)]"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="58"
            fill="none"
            stroke="#c9a24f"
            strokeWidth="1.2"
            strokeDasharray="0.5 6"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-royal text-3xl font-semibold text-primary">
          {progress}%
        </p>
      </div>
      <GoldDivider className="mt-8 w-40" />
      <p className="mt-4 font-royal text-xs uppercase tracking-[0.4em] text-muted-foreground">
        Preparing your invitation
      </p>
      <p className="mt-2 font-script text-3xl text-gold">
        {invitation.hashtag}
      </p>
    </div>
  );
}
