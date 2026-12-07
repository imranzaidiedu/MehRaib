import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { invitation, type EventId, type WeddingEvent } from "@/config/invitation";
import { celebrate } from "@/lib/confetti";
import { buildRsvpPayload, type RsvpAnswer } from "@/lib/rsvp";

export function Rsvp({ events, guestName }: { events: WeddingEvent[]; guestName: string }) {
  const [name, setName] = useState(guestName);
  const [answers, setAnswers] = useState<Partial<Record<EventId, RsvpAnswer>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const displayName = name || guestName;
  const complete = displayName.trim() && events.every((event) => answers[event.id]);
  const attending = Object.values(answers).some((answer) => answer === "yes");

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!complete) return;
    setStatus("sending");
    const payload = buildRsvpPayload(displayName, answers);
    try {
      if (!invitation.rsvpEndpoint) throw new Error("RSVP endpoint not configured");
      await fetch(invitation.rsvpEndpoint, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(payload),
      });
      setStatus("done");
      if (attending) void celebrate();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  if (status === "done" && !attending) {
    // Shown when the guest declined every event on their invitation.
    return (
      <section className="flex h-full flex-col items-center justify-center royal-card p-8 text-center shadow-elegant" aria-live="polite">
        <p className="font-urdu text-3xl leading-loose text-secondary" lang="ur">اپنی دعاؤں میں یاد رکھیے گا</p>
        <h2 className="mt-3 font-script text-5xl leading-tight text-gold">You'll be dearly missed</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
          Thank you for letting us know, {displayName.trim()}. Our celebrations won't feel quite complete without you, and we will
          dearly miss you on our special day.
        </p>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
          Please keep us in your prayers and duas as we begin this new journey together.
        </p>
        <p className="mt-5 font-script text-3xl text-primary">With love, Faiz &amp; Laraib</p>
        <RsvpContacts />
      </section>
    );
  }

  if (status === "done") {
    return (
      <section className="flex h-full flex-col items-center justify-center royal-card p-8 text-center shadow-elegant" aria-live="polite">
        <p className="font-urdu text-3xl text-secondary" lang="ur">جزاک اللہ خیر</p>
        <h2 className="mt-3 font-script text-5xl leading-tight text-gold">JazakAllah Khair</h2>
        <p className="mt-3 text-lg text-muted-foreground">Your response has been received. We can't wait to celebrate with you.</p>
        <RsvpContacts />
      </section>
    );
  }

  return (
    <section id="rsvp" className="h-full royal-card p-6 shadow-elegant sm:p-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Kindly respond</p>
        <h2 className="mt-2 font-script text-5xl leading-tight text-gold">RSVP</h2>
      </div>
      <form onSubmit={submit} className="mt-7 space-y-5">
        <label className="block">
          <span className="text-sm uppercase tracking-widest text-muted-foreground">Your name</span>
          <input
            value={name || guestName}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
            className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-lg outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        {events.map((event) => (
          <fieldset key={event.id} className="rounded-xl border border-border p-4">
            <legend className="px-2 font-script text-3xl text-primary">{event.name}</legend>
            <p className="text-sm text-muted-foreground">{event.dateLabel} · {event.timeLabel}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {(["yes", "no"] as const).map((answer) => (
                <button
                  type="button"
                  key={answer}
                  aria-pressed={answers[event.id] === answer}
                  onClick={() => setAnswers((current) => ({ ...current, [event.id]: answer }))}
                  className={`rounded-full border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                    answers[event.id] === answer
                      ? answer === "yes"
                        ? "border-secondary bg-secondary text-secondary-foreground"
                        : "border-primary bg-primary text-primary-foreground"
                      : "border-input hover:border-primary"
                  }`}
                >
                  {answer === "yes" ? "Joyfully attend" : "Regretfully decline"}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
        {status === "error" && <p className="text-sm text-destructive" role="alert">We couldn't send your response. Please try again or contact the family directly.</p>}
        <button
          disabled={!complete || status === "sending"}
          className="w-full rounded-full bg-gold py-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground shadow-elegant transition-transform hover:scale-[1.02] disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send RSVP"}
        </button>
      </form>
      <RsvpContacts />
    </section>
  );
}

/** "0300 7485852" for display (international numbers show as written); "923007485852" for tel: and WhatsApp links. */
const displayPhone = (phone: string) => phone.replace(/^(\d{4})(\d+)$/, "$1 $2");
const internationalPhone = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "92");

function RsvpContacts() {
  return (
    <div className="mt-8 w-full border-t border-border pt-6 text-center">
      <p className="font-royal text-xs uppercase tracking-[0.3em] text-secondary">Have a question?</p>
      <p className="mt-1 text-sm text-muted-foreground">Call or message us anytime.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {invitation.contacts.map((contact) => {
          const number = internationalPhone(contact.phone);
          return (
            <li key={contact.phone} className="rounded-xl border border-border bg-background/60 px-4 py-3">
              <p className="font-display text-lg font-semibold text-primary">{contact.name}</p>
              <p className="text-base tracking-wider text-foreground">{displayPhone(contact.phone)}</p>
              <div className="mt-2 flex justify-center gap-2">
                <a
                  href={`tel:+${number}`}
                  aria-label={`Call ${contact.name}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 font-royal text-[11px] font-semibold uppercase tracking-widest text-primary-foreground"
                >
                  <Phone className="size-3.5" /> Call
                </a>
                <a
                  href={`https://wa.me/${number}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${contact.name}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-secondary px-3 py-1.5 font-royal text-[11px] font-semibold uppercase tracking-widest text-secondary"
                >
                  <MessageCircle className="size-3.5" /> WhatsApp
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
