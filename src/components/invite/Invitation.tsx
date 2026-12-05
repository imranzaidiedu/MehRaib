import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, MapPin, Music, Pause, Shirt } from "lucide-react";
import { invitation, type EventId, type WeddingEvent } from "@/config/invitation";
import { fetchGuests, findGuest, parseEventsParam } from "@/lib/guests";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";
import { Rsvp } from "./Rsvp";

const allIds = invitation.events.map((e) => e.id);
const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

interface Invitee {
  name: string;
  seats: Partial<Record<EventId, number>>;
}

function useInvitee() {
  const [state, setState] = useState<{ invitee: Invitee | null; loading: boolean }>({ invitee: null, loading: true });
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const name = q.get("guest") ?? q.get("name") ?? "";
    const manual = parseEventsParam(q.get("events"), allIds);
    if (manual.length || !name) {
      setState({
        invitee: name ? { name, seats: Object.fromEntries(manual.map((id) => [id, 0])) } : null,
        loading: false,
      });
      return;
    }
    fetchGuests(invitation.sheetId, invitation.sheetNameColumn, invitation.sheetColumns)
      .then((gs) => setState({ invitee: findGuest(gs, name) ?? { name, seats: {} }, loading: false }))
      .catch(() => setState({ invitee: { name, seats: {} }, loading: false }));
  }, []);
  return state;
}

export function Invitation() {
  const { invitee, loading } = useInvitee();
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(true);
  const audio = useRef<HTMLAudioElement>(null);

  // Invited events: explicit list from sheet/URL; a guest not found (or no guest) sees all.
  const events = useMemo<WeddingEvent[]>(() => {
    const ids = invitee ? (Object.keys(invitee.seats) as EventId[]) : [];
    return ids.length ? invitation.events.filter((e) => ids.includes(e.id)) : invitation.events;
  }, [invitee]);

  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { a.pause(); setPlaying(false); }
  };

  const open = () => {
    setOpened(true);
    audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  return (
    <div className="min-h-screen bg-background pattern-bg text-foreground">
      <audio ref={audio} src={asset(invitation.musicUrl)} loop preload="none" onError={() => setHasMusic(false)} />

      {!opened && <Cover name={invitee?.name} loading={loading} onOpen={open} />}

      {opened && hasMusic && (
        <button
          onClick={toggleMusic}
          aria-label={playing ? "Pause music" : "Play music"}
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-gold text-primary-foreground shadow-elegant"
        >
          {playing ? <Pause className="size-5" /> : <Music className="size-5" />}
        </button>
      )}

      <main className="mx-auto max-w-3xl px-5 pb-24">
        <Hero name={invitee?.name} />
        <Countdown target={events[0]?.start ?? invitation.events[0]!.start} />
        <section className="space-y-8 py-12" aria-label="Events">
          <SectionTitle eyebrow="Celebrations" title={events.length > 1 ? "Join us for" : "You're invited to"} />
          {events.map((e, i) => (
            <EventCard key={e.id} event={e} seats={invitee?.seats[e.id]} delay={i * 120} />
          ))}
        </section>
        <Rsvp events={events} guestName={invitee?.name ?? ""} seats={invitee?.seats ?? {}} />
        <footer className="pt-16 text-center">
          <p className="font-script text-4xl text-gold">{invitation.hashtag}</p>
          <p className="mt-3 text-sm text-muted-foreground">Share your moments with our hashtag</p>
        </footer>
      </main>
    </div>
  );
}

function Cover({ name, loading, onOpen }: { name: string | undefined; loading: boolean; onOpen: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background pattern-bg px-6">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-ivory p-8 text-center text-ivory-foreground shadow-elegant animate-rise">
        <p className="font-urdu text-2xl" lang="ar">بِسْمِ ٱللَّٰهِ</p>
        <p className="mt-6 text-xs uppercase tracking-[0.3em]">The Wedding of</p>
        <h1 className="mt-2 font-script text-5xl leading-tight">Faiz &amp; Laraib</h1>
        <div className="my-6 h-px bg-primary" />
        <p className="text-sm italic">Specially invited</p>
        <p className="mt-1 min-h-8 text-2xl font-semibold">{loading ? "…" : name || "Our Dear Guest"}</p>
        <button
          onClick={onOpen}
          className="mt-8 grid size-24 mx-auto place-items-center rounded-full bg-gold font-script text-3xl text-primary-foreground shadow-elegant transition-transform hover:scale-105"
        >
          Open
        </button>
        <p className="mt-3 text-xs uppercase tracking-widest">Tap to open the invitation</p>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">{eyebrow}</p>
      <h2 className="mt-2 px-4 py-1 font-script text-5xl leading-tight text-gold">{title}</h2>
    </div>
  );
}

function Hero({ name }: { name: string | undefined }) {
  const { groom, bride } = invitation;
  return (
    <header className="pt-16 text-center animate-rise">
      <p className="font-urdu text-3xl text-primary" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
      {name && <p className="mt-8 text-lg italic text-muted-foreground">Dear {name},</p>}
      <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
        With the blessings of Allah, together with our families, we request the honour of your presence at the wedding of
      </p>
      <div className="mt-10 space-y-2">
        <h1 className="font-script text-6xl text-gold sm:text-7xl">{groom.name}</h1>
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Son of {groom.parents}</p>
      </div>
      <p className="my-6 font-script text-5xl text-primary">&amp;</p>
      <div className="space-y-2">
        <h1 className="font-script text-6xl text-gold sm:text-7xl">{bride.name}</h1>
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Daughter of {bride.parents}</p>
      </div>
      <p className="mt-10 text-2xl tracking-widest text-primary">{invitation.hashtag}</p>
    </header>
  );
}

function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - (now ?? 0));
  const parts = [
    ["Days", Math.floor(diff / 864e5)],
    ["Hours", Math.floor(diff / 36e5) % 24],
    ["Minutes", Math.floor(diff / 6e4) % 60],
    ["Seconds", Math.floor(diff / 1e3) % 60],
  ] as const;
  return (
    <div className="mt-12 grid grid-cols-4 gap-2 sm:gap-4">
      {parts.map(([label, v]) => (
        <div key={label} className="rounded-xl border border-border bg-card py-4 text-center">
          <p className="text-3xl font-semibold text-gold sm:text-4xl">{now === null ? "--" : v}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">{label}</p>
        </div>
      ))}
    </div>
  );
}

function EventCard({ event: e, seats, delay }: { event: WeddingEvent; seats: number | undefined; delay: number }) {
  const title = `${e.name} — Faiz & Laraib ${invitation.hashtag}`;
  const downloadIcs = () => {
    const url = URL.createObjectURL(new Blob([icsFile(e, title)], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${e.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <article
      className="overflow-hidden rounded-2xl border border-border bg-ivory text-ivory-foreground shadow-elegant animate-rise"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="bg-gold px-6 py-5 text-center text-primary-foreground">
        <p className="font-urdu text-2xl" lang="ur">{e.urdu}</p>
        <h3 className="font-script text-5xl">{e.name}</h3>
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="text-center">
          <p className="text-xl font-semibold">{e.dateLabel}</p>
          <p className="text-lg">{e.timeLabel}</p>
          {seats ? <p className="mt-2 text-sm italic">Reserved for {seats} {seats === 1 ? "guest" : "guests"}</p> : null}
        </div>
        <div className="flex gap-3">
          <MapPin className="mt-1 size-5 shrink-0" />
          <p className="min-w-0 text-lg">{e.venue}</p>
        </div>
        <div className="flex gap-3">
          <Shirt className="mt-1 size-5 shrink-0" />
          <div className="min-w-0 space-y-1">
            <p className="text-xs uppercase tracking-widest">Dress code</p>
            <p><span className="font-semibold">Girls:</span> {e.dressCode.girls}</p>
            <p><span className="font-semibold">Boys:</span> {e.dressCode.boys}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={e.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory-foreground px-5 py-3 text-sm font-semibold uppercase tracking-widest text-ivory"
          >
            <MapPin className="size-4" /> Get directions
          </a>
          <details className="group relative">
            <summary className="inline-flex w-full cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-ivory-foreground px-5 py-3 text-sm font-semibold uppercase tracking-widest">
              <CalendarPlus className="size-4" /> Add to calendar
            </summary>
            <div className="mt-2 grid gap-2 rounded-xl border border-ivory-foreground/30 p-2 text-sm">
              <a className="rounded-lg px-3 py-2 hover:bg-ivory-foreground/10" href={googleCalendarUrl(e, title)} target="_blank" rel="noreferrer">Google Calendar</a>
              <button className="rounded-lg px-3 py-2 text-left hover:bg-ivory-foreground/10" onClick={downloadIcs}>Apple / Outlook (.ics)</button>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}
