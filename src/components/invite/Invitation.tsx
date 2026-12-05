import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, MapPin, Music, Pause, Shirt } from "lucide-react";
import { invitation, type EventId, type WeddingEvent } from "@/config/invitation";
import { fetchInvitationGuests, findGuest, parseEventsParam, parseEventValue, type Guest } from "@/lib/guests";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";
import { celebrate } from "@/lib/confetti";
import { Rsvp } from "./Rsvp";
import { Reveal, ScrollAmbience } from "./Motion";
import { VenueMap } from "./VenueMap";

const allIds = invitation.events.map((event) => event.id);
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

interface InviteeState {
  invitee: Guest | null;
  loading: boolean;
  eventIds: EventId[];
}

function useInvitee(): InviteeState {
  const [state, setState] = useState<InviteeState>({ invitee: null, loading: true, eventIds: [] });
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const name = query.get("guest") ?? query.get("name") ?? "";
    const manual = parseEventsParam(query.get("events"), allIds);
    const grouped = parseEventValue(query.get("value"), allIds);
    const eventIds = manual.length ? manual : grouped;
    const finish = (invitee: Guest | null) => setState({ invitee, loading: false, eventIds });

    if (!name) {
      finish(null);
      return;
    }
    fetchInvitationGuests(invitation.sheetId, invitation.sheetName)
      .then((guests) => finish(findGuest(guests, name) ?? { name }))
      .catch(() => finish({ name }));
  }, []);
  return state;
}

export function Invitation() {
  const { invitee, loading, eventIds } = useInvitee();
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(true);
  const audio = useRef<HTMLAudioElement>(null);

  // ?events= remains the custom override; otherwise ?value=1|2|3 selects a group.
  const events = useMemo<WeddingEvent[]>(() => {
    const ids = eventIds.length ? eventIds : allIds;
    return invitation.events.filter((event) => ids.includes(event.id));
  }, [eventIds]);

  const toggleMusic = () => {
    const element = audio.current;
    if (!element) return;
    if (element.paused) element.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { element.pause(); setPlaying(false); }
  };

  const open = () => {
    setOpened(true);
    void celebrate();
    audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background pattern-bg text-foreground">
      <audio ref={audio} src={asset(invitation.musicUrl)} loop preload="none" onError={() => setHasMusic(false)} />

      {!opened && <Cover name={invitee?.name} loading={loading} onOpen={open} />}

      {opened && (
        <>
          <ScrollAmbience />
          {hasMusic && (
            <button
              onClick={toggleMusic}
              aria-label={playing ? "Pause music" : "Play music"}
              className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant transition-transform hover:scale-105"
            >
              {playing ? <Pause className="size-5" /> : <Music className="size-5" />}
            </button>
          )}
          <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24">
            <div className="mx-auto max-w-3xl">
              <Hero name={invitee?.name} />
              <Reveal><Countdown target={events[0]?.start ?? invitation.events[0]!.start} /></Reveal>
              <section className="space-y-8 py-12" aria-label="Events">
                <Reveal>
                  <SectionTitle eyebrow="Celebrations" title={events.length > 1 ? "Join us for" : "You're invited to"} />
                </Reveal>
                {events.map((event, index) => (
                  <Reveal key={event.id} delay={index * 100} from={index % 2 ? "right" : "left"}>
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </section>
            </div>
            <section className="grid items-stretch gap-8 lg:grid-cols-2" aria-label="RSVP and venue map">
              <Reveal from="left" className="h-full">
                <Rsvp events={events} guestName={invitee?.name ?? ""} />
              </Reveal>
              <Reveal from="right" delay={120} className="h-full">
                <VenueMap events={events} />
              </Reveal>
            </section>
            <footer className="pt-16 text-center">
              <p className="font-script text-4xl text-gold">{invitation.hashtag}</p>
              <p className="mt-3 text-sm text-muted-foreground">Share your moments with our hashtag</p>
            </footer>
          </main>
        </>
      )}
    </div>
  );
}

function Cover({ name, loading, onOpen }: { name: string | undefined; loading: boolean; onOpen: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background pattern-bg px-6">
      <div className="ambient-piece cover-orbit left-[8%] top-[12%]" aria-hidden="true" />
      <div className="ambient-piece ambient-piece-green cover-orbit right-[10%] top-[22%]" aria-hidden="true" />
      <div className="relative w-full max-w-sm rounded-3xl border border-border bg-ivory p-8 text-center text-ivory-foreground shadow-elegant animate-rise">
        <div className="absolute inset-3 rounded-2xl border border-border" aria-hidden="true" />
        <div className="relative">
          <p className="font-urdu text-2xl text-secondary" lang="ar">بِسْمِ ٱللَّٰهِ</p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em]">The Wedding of</p>
          <h1 className="mt-2 font-script text-5xl leading-tight text-gold">Faiz &amp; Laraib</h1>
          <div className="mx-auto my-6 h-px w-32 bg-primary" />
          <p className="text-sm italic text-muted-foreground">Specially invited</p>
          <p className="mt-1 min-h-8 text-2xl font-semibold">{loading ? "…" : name || "Our Dear Guest"}</p>
          <button
            onClick={onOpen}
            className="mx-auto mt-8 grid size-24 place-items-center rounded-full bg-gold font-script text-3xl text-primary-foreground shadow-elegant transition-transform hover:rotate-3 hover:scale-105"
          >
            Open
          </button>
          <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Tap to open the invitation</p>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-secondary">{eyebrow}</p>
      <h2 className="mt-2 px-4 py-1 font-script text-5xl leading-tight text-gold">{title}</h2>
    </div>
  );
}

function Hero({ name }: { name: string | undefined }) {
  const { groom, bride } = invitation;
  return (
    <header className="pt-16 text-center animate-rise">
      <p className="font-urdu text-3xl text-secondary" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
      {name && <p className="mt-8 text-lg italic text-muted-foreground">Dear {name},</p>}
      <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
        With the blessings of Allah, together with our families, we request the honour of your presence at the wedding of
      </p>
      <div className="mt-10 space-y-2">
        <h1 className="font-script text-6xl text-gold sm:text-7xl">{groom.name}</h1>
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Son of {groom.parents}</p>
      </div>
      <p className="my-6 font-script text-5xl text-secondary">&amp;</p>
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
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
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
      {parts.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-border bg-card py-4 text-center shadow-elegant">
          <p className="text-3xl font-semibold text-primary sm:text-4xl">{now === null ? "--" : value}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">{label}</p>
        </div>
      ))}
    </div>
  );
}

function EventCard({ event }: { event: WeddingEvent }) {
  const title = `${event.name} — Faiz & Laraib ${invitation.hashtag}`;
  const downloadIcs = () => {
    const url = URL.createObjectURL(new Blob([icsFile(event, title)], { type: "text/calendar" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${event.id}.ics`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-ivory text-ivory-foreground shadow-elegant">
      <div className="bg-gold px-6 py-5 text-center text-primary-foreground">
        <p className="font-urdu text-2xl" lang="ur">{event.urdu}</p>
        <h3 className="font-script text-5xl">{event.name}</h3>
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="text-center">
          <p className="text-xl font-semibold">{event.dateLabel}</p>
          <p className="text-lg text-secondary">{event.timeLabel}</p>
        </div>
        <div className="flex gap-3">
          <MapPin className="mt-1 size-5 shrink-0 text-primary" />
          <p className="min-w-0 text-lg">{event.venue}</p>
        </div>
        <div className="flex gap-3">
          <Shirt className="mt-1 size-5 shrink-0 text-secondary" />
          <div className="min-w-0 space-y-1">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Dress code</p>
            <p><span className="font-semibold">Girls:</span> {event.dressCode.girls}</p>
            <p><span className="font-semibold">Boys:</span> {event.dressCode.boys}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            <MapPin className="size-4" /> Get directions
          </a>
          <details className="group relative">
            <summary className="inline-flex w-full cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-secondary px-5 py-3 text-sm font-semibold uppercase tracking-widest text-secondary">
              <CalendarPlus className="size-4" /> Add to calendar
            </summary>
            <div className="mt-2 grid gap-2 rounded-xl border border-border bg-background p-2 text-sm">
              <a className="rounded-lg px-3 py-2 hover:bg-accent" href={googleCalendarUrl(event, title)} target="_blank" rel="noreferrer">Google Calendar</a>
              <button className="rounded-lg px-3 py-2 text-left hover:bg-accent" onClick={downloadIcs}>Apple / Outlook (.ics)</button>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}
