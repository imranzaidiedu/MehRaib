import { useEffect, useRef, useState } from "react";
import type { WeddingEvent } from "@/config/invitation";
import { celebrate } from "@/lib/confetti";

const BRUSH = 22;

function dateParts(iso: string) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      ...options,
    }).format(date);
  return {
    weekday: part({ weekday: "long" }),
    day: part({ day: "numeric" }),
    monthYear: `${part({ month: "long" })} ${part({ year: "numeric" })}`,
  };
}

function paintFoil(canvas: HTMLCanvasElement) {
  const box = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * dpr);
  canvas.height = Math.round(box.height * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const { width, height } = box;

  const foil = ctx.createLinearGradient(0, 0, width, height);
  foil.addColorStop(0, "#9c7430");
  foil.addColorStop(0.25, "#d9b866");
  foil.addColorStop(0.5, "#f6e3a8");
  foil.addColorStop(0.75, "#cfa955");
  foil.addColorStop(1, "#8f6a28");
  ctx.fillStyle = foil;
  ctx.fillRect(0, 0, width, height);

  // fine glitter
  for (let i = 0; i < (width * height) / 90; i++) {
    ctx.fillStyle = `rgba(255, 250, 225, ${Math.random() * 0.5})`;
    ctx.fillRect(Math.random() * width, Math.random() * height, 1.2, 1.2);
  }
  // engraved border
  ctx.strokeStyle = "rgba(110, 76, 21, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(10.5, 10.5, width - 21, height - 21);
  ctx.strokeStyle = "rgba(255, 246, 214, 0.6)";
  ctx.strokeRect(14.5, 14.5, width - 29, height - 29);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(96, 64, 16, 0.8)";
  ctx.font = '600 15px Cinzel, "Cormorant Garamond", serif';
  ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 - 10);
  ctx.font = 'italic 16px "Cormorant Garamond", serif';
  ctx.fillText("the date we begin forever", width / 2, height / 2 + 16);
}

/** Gold foil card that guests rub away to uncover the date of their first celebration. */
export function ScratchReveal({ event }: { event: WeddingEvent }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const scratched = useRef(false);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const { weekday, day, monthYear } = dateParts(event.start);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const paint = () => {
      if (!scratched.current) paintFoil(canvas);
    };
    paint();
    void document.fonts?.ready.then(paint);
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    void celebrate({ origin: { x: 0.5, y: 0.55 } });
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const scratch = (to: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    scratched.current = true;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * 2;
    ctx.beginPath();
    const from = last.current ?? to;
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x + 0.01, to.y);
    ctx.stroke();
    last.current = to;
  };

  const clearedShare = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return 0;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i]! < 40) clear++;
    }
    return total ? clear / total : 0;
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="scratch-card">
        <div className="scratch-date">
          <p className="font-royal text-sm uppercase tracking-[0.35em] text-secondary">
            {weekday}
          </p>
          <p className="my-1 font-royal text-7xl font-semibold leading-none text-primary">
            {day}
          </p>
          <p className="font-royal text-lg uppercase tracking-[0.25em] text-foreground">
            {monthYear}
          </p>
          <p className="mt-3 text-lg italic text-muted-foreground">
            {event.name} · {event.timeLabel}
          </p>
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`scratch-foil ${revealed ? "is-gone" : ""}`}
          onPointerDown={(e) => {
            drawing.current = true;
            last.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratch(point(e));
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            scratch(point(e));
            if (++moves.current % 12 === 0 && clearedShare() > 0.45) reveal();
          }}
          onPointerUp={() => {
            drawing.current = false;
            last.current = null;
            if (clearedShare() > 0.45) reveal();
          }}
          onPointerCancel={() => {
            drawing.current = false;
            last.current = null;
          }}
        />
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {revealed ? (
          "Mark your calendar — we can't wait to see you."
        ) : (
          <>
            Rub the gold with your finger, or{" "}
            <button
              type="button"
              onClick={reveal}
              className="font-semibold text-primary underline underline-offset-4"
            >
              reveal it instantly
            </button>
            .
          </>
        )}
      </p>
    </div>
  );
}
