import { useState } from "react";
import { invitation, type EventId, type WeddingEvent } from "@/config/invitation";

type Answer = "yes" | "no";

export function Rsvp({ events, guestName, seats }: { events: WeddingEvent[]; guestName: string; seats: Partial<Record<EventId, number>> }) {
  const [name, setName] = useState(guestName);
  const [answers, setAnswers] = useState<Partial<Record<EventId, Answer>>>({});
  const [counts, setCounts] = useState<Partial<Record<EventId, number>>>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const displayName = name || guestName;
  const complete = displayName.trim() && events.every((e) => answers[e.id]);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!complete) return;
    setStatus("sending");
    const body = new URLSearchParams({ guest: displayName.trim(), message });
    for (const e of events) {
      const a = answers[e.id];
      body.set(e.id, a === "yes" ? `Yes (${counts[e.id] ?? 1})` : "No");
    }
    try {
      if (!invitation.rsvpEndpoint) throw new Error("RSVP endpoint not configured");
      await fetch(invitation.rsvpEndpoint, { method: "POST", mode: "no-cors", body });
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <section className="rounded-2xl border border-border bg-card p-8 text-center">
        <h2 className="font-script text-5xl text-gold">JazakAllah Khair</h2>
        <p className="mt-3 text-lg text-muted-foreground">Your response has been received. We can't wait to celebrate with you.</p>
      </section>
    );
  }

  return (
    <section id="rsvp" className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Kindly respond</p>
        <h2 className="mt-2 font-script text-5xl text-gold">RSVP</h2>
      </div>
      <form onSubmit={submit} className="mt-8 space-y-6">
        <label className="block">
          <span className="text-sm uppercase tracking-widest text-muted-foreground">Your name</span>
          <input
            value={name || guestName}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-lg outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        {events.map((e) => {
          const max = seats[e.id] || 10;
          return (
            <fieldset key={e.id} className="rounded-xl border border-border p-4">
              <legend className="px-2 font-script text-3xl text-primary">{e.name}</legend>
              <p className="text-sm text-muted-foreground">{e.dateLabel} · {e.timeLabel}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(["yes", "no"] as const).map((a) => (
                  <button
                    type="button"
                    key={a}
                    aria-pressed={answers[e.id] === a}
                    onClick={() => setAnswers((s) => ({ ...s, [e.id]: a }))}
                    className={`rounded-full border px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                      answers[e.id] === a ? "border-primary bg-gold text-primary-foreground" : "border-input"
                    }`}
                  >
                    {a === "yes" ? "Joyfully attend" : "Regretfully decline"}
                  </button>
                ))}
              </div>
              {answers[e.id] === "yes" && max > 1 && (
                <label className="mt-3 flex items-center justify-between gap-3 text-sm">
                  <span>Number of guests{seats[e.id] ? ` (up to ${max})` : ""}</span>
                  <select
                    value={counts[e.id] ?? 1}
                    onChange={(ev) => setCounts((s) => ({ ...s, [e.id]: Number(ev.target.value) }))}
                    className="rounded-lg border border-input bg-background px-3 py-2"
                  >
                    {Array.from({ length: max }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              )}
            </fieldset>
          );
        })}
        <label className="block">
          <span className="text-sm uppercase tracking-widest text-muted-foreground">Wishes for the couple (optional)</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        {status === "error" && <p className="text-sm text-destructive">We couldn't send your response. Please try again or contact the family directly.</p>}
        <button
          disabled={!complete || status === "sending"}
          className="w-full rounded-full bg-gold py-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send RSVP"}
        </button>
      </form>
    </section>
  );
}
