import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, MapPin, Music, Pause, Shirt } from "lucide-react";
import {
  invitation,
  type EventId,
  type WeddingEvent,
} from "@/config/invitation";
import {
  fetchInvitationGuests,
  findGuest,
  parseEventsParam,
  parseEventValue,
  type Guest,
} from "@/lib/guests";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";
import { celebrate } from "@/lib/confetti";
import { Rsvp } from "./Rsvp";
import { Reveal, ScrollAmbience } from "./Motion";
import { Backdrop } from "./Backdrop";
import { Loader, useAssetsReady } from "./Loader";
import { ScratchReveal } from "./ScratchReveal";
import { EventTimeline } from "./Timeline";
import { VenueMap } from "./VenueMap";
import {
  ArchGarland,
  Bow,
  DoorArch,
  DoorLeaf,
  Dove,
  FallingPetals,
  GoldDivider,
  Lantern,
  Palace,
  RoseCorner,
  RoseVine,
  RoyalDefs,
  ScrollCard,
  Valance,
} from "./Royal";

const allIds = invitation.events.map((event) => event.id);
/** Save the Date and the countdown always use the Wedding Ceremony date, whichever events a link shows. */
const weddingEvent =
  invitation.events.find((event) => event.id === "wedding") ??
  invitation.events[0]!;
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
const firstName = (full: string) => full.split(" ")[0] ?? full;
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Phase = "loading" | "cover" | "opening" | "open";

interface InviteeState {
  invitee: Guest | null;
  loading: boolean;
  eventIds: EventId[];
}

function useInvitee(): InviteeState {
  const [state, setState] = useState<InviteeState>({
    invitee: null,
    loading: true,
    eventIds: [],
  });
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const name = query.get("guest") ?? query.get("name") ?? "";
    const manual = parseEventsParam(query.get("events"), allIds);
    const grouped = parseEventValue(query.get("value"), allIds);
    const eventIds = manual.length ? manual : grouped;
    const finish = (invitee: Guest | null) =>
      setState({ invitee, loading: false, eventIds });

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
  const assetsReady = useAssetsReady();
  const [phase, setPhase] = useState<Phase>("loading");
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
    if (element.paused)
      element
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    else {
      element.pause();
      setPlaying(false);
    }
  };

  const open = () => {
    if (phase !== "cover") return;
    setPhase("opening");
    window.setTimeout(() => void celebrate(), reducedMotion() ? 0 : 900);
    audio.current
      ?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
    window.setTimeout(() => setPhase("open"), reducedMotion() ? 300 : 2900);
  };

  const showMain = phase === "opening" || phase === "open";

  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground">
      <RoyalDefs />
      <audio
        ref={audio}
        src={asset(invitation.musicUrl)}
        loop
        preload="none"
        onError={() => setHasMusic(false)}
      />

      {phase === "loading" && (
        <Loader
          ready={assetsReady && !loading}
          onDone={() => setPhase("cover")}
        />
      )}
      {phase !== "open" && (
        <Cover
          name={invitee?.name}
          loading={loading}
          opening={phase === "opening"}
          onOpen={open}
        />
      )}

      {showMain && (
        <>
          <Backdrop />
          <ScrollAmbience />
          {hasMusic && (
            <button
              onClick={toggleMusic}
              aria-label={playing ? "Pause music" : "Play music"}
              className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant ring-2 ring-[#c9a24f] ring-offset-2 ring-offset-background transition-transform hover:scale-105"
            >
              {playing ? (
                <Pause className="size-5" />
              ) : (
                <Music className="size-5" />
              )}
            </button>
          )}
          <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24">
            <div className="mx-auto max-w-3xl">
              <Hero name={invitee?.name} />

              <section className="py-14" aria-label="Save the date">
                <Reveal>
                  <SectionTitle title="Save the Date" />
                  <p className="mx-auto -mt-2 mb-8 max-w-sm text-center text-lg text-muted-foreground">
                    Beneath the gold lies the date of our wedding day.
                  </p>
                </Reveal>
                <Reveal delay={120}>
                  <ScratchReveal event={weddingEvent} />
                </Reveal>
              </section>

              <Reveal>
                <ScrollCard>
                  <div className="text-center">
                    <p className="font-script text-3xl text-gold">
                      Counting the moments
                    </p>
                    <p className="mt-1 font-royal text-sm uppercase tracking-[0.3em] text-primary">
                      until the {weddingEvent.name}
                    </p>
                    <Countdown target={weddingEvent.start} />
                  </div>
                </ScrollCard>
              </Reveal>

              <section className="space-y-10 py-16" aria-label="Events">
                <Reveal>
                  <SectionTitle
                    eyebrow="Celebrations"
                    title={
                      events.length > 1 ? "Join us for" : "You're invited to"
                    }
                  />
                </Reveal>
                <EventTimeline>
                  <div className="space-y-12">
                    {events.map((event, index) => (
                      <Reveal
                        key={event.id}
                        delay={index * 100}
                        from={index % 2 ? "right" : "left"}
                        className="timeline-item"
                      >
                        <span className="timeline-node" aria-hidden="true" />
                        <EventCard event={event} index={index} />
                      </Reveal>
                    ))}
                  </div>
                </EventTimeline>
              </section>
            </div>
            <section
              className="grid items-stretch gap-8 lg:grid-cols-2"
              aria-label="RSVP and venue map"
            >
              <Reveal from="left" className="h-full">
                <Rsvp events={events} guestName={invitee?.name ?? ""} />
              </Reveal>
              <Reveal from="right" delay={120} className="h-full">
                <VenueMap events={events} />
              </Reveal>
            </section>
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

/* ---------- Cover: carved palace doors tied with a satin bow ---------- */

function Cover({
  name,
  loading,
  opening,
  onOpen,
}: {
  name: string | undefined;
  loading: boolean;
  opening: boolean;
  onOpen: () => void;
}) {
  const { groom, bride } = invitation;
  return (
    <div className={`royal-cover ${opening ? "is-opening" : ""}`}>
      <div className="cover-wall" aria-hidden="true" />
      <RoseVine className="cover-vine cover-vine-left" />
      <RoseVine className="cover-vine cover-vine-right" flip />
      <RoseCorner className="cover-corner cover-corner-left" />
      <RoseCorner className="cover-corner cover-corner-right" />
      <Lantern className="cover-lantern cover-lantern-left" />
      <Lantern className="cover-lantern cover-lantern-right" />
      <FallingPetals className="cover-petals" />
      <div className="cover-stage">
        <header className="cover-title">
          <p
            className="font-urdu text-2xl leading-relaxed text-gold sm:text-3xl"
            lang="ar"
          >
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="mt-1 font-royal text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            The wedding celebrations of
          </p>
          <p className="font-script text-5xl leading-tight text-primary sm:text-6xl">
            {firstName(groom.name)} &amp; {firstName(bride.name)}
          </p>
        </header>
        <button
          type="button"
          className="door-frame"
          onClick={onOpen}
          disabled={opening}
          aria-label="Open the invitation"
        >
          <DoorArch />
          <div className="door-leaf door-leaf-left">
            <DoorLeaf />
          </div>
          <div className="door-leaf door-leaf-right">
            <DoorLeaf mirrored />
          </div>
          <ArchGarland />
          <div className="door-bow">
            <Bow />
          </div>
          <div className="gift-tag">
            <p className="text-xs italic text-muted-foreground">
              Specially invited
            </p>
            <p className="font-display text-lg font-semibold leading-tight text-primary">
              {loading ? "…" : name || "Our Dear Guest"}
            </p>
          </div>
        </button>
        <div className="cover-steps" aria-hidden="true">
          <span />
          <span />
        </div>
        <p className="cover-hint">
          <span className="cover-hint-ring" aria-hidden="true" />
          Tap the doors to open
        </p>
      </div>
    </div>
  );
}

/* ---------- Main page sections ---------- */

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-6 text-center">
      {eyebrow && <p className="font-script text-3xl text-gold">{eyebrow}</p>}
      <h2 className="mt-1 font-display text-4xl font-semibold text-primary sm:text-5xl">
        {title}
      </h2>
      <GoldDivider className="mx-auto mt-4 w-44" />
    </div>
  );
}

function Hero({ name }: { name: string | undefined }) {
  const { groom, bride } = invitation;
  return (
    <header className="relative -mx-5 text-center">
      <Valance />
      <Lantern className="lantern lantern-left" />
      <Lantern className="lantern lantern-right" />
      <RoseCorner className="hero-rose hero-rose-left" />
      <RoseCorner className="hero-rose hero-rose-right" />
      <div className="relative px-6 pt-24 animate-rise sm:pt-28">
        <Dove className="dove dove-left" />
        <Dove className="dove dove-right" />
        <p
          className="font-urdu text-4xl leading-relaxed text-gold sm:text-5xl"
          lang="ar"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="mt-2 font-royal text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:text-xs">
          In the name of Allah, the Most Gracious, the Most Merciful
        </p>
        <GoldDivider className="mx-auto mt-6 w-48" />
        {name && (
          <p className="mt-6 text-xl italic text-muted-foreground">
            Dear {name},
          </p>
        )}
        <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
          With the blessings of Allah, and together with our families, we
          joyfully invite you to celebrate the union of
        </p>
        <div className="mt-9 space-y-2">
          <h1 className="font-display text-5xl font-semibold leading-tight text-primary sm:text-6xl">
            {groom.name}
          </h1>
          <p className="font-royal text-[11px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
            Son of {groom.parents}
          </p>
        </div>
        <p className="my-3 font-script text-6xl text-gold">&amp;</p>
        <div className="space-y-2">
          <h1 className="font-display text-5xl font-semibold leading-tight text-primary sm:text-6xl">
            {bride.name}
          </h1>
          <p className="font-royal text-[11px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
            Daughter of {bride.parents}
          </p>
        </div>
        <p className="mt-8 font-royal text-xl tracking-[0.3em] text-gold">
          {invitation.hashtag}
        </p>
      </div>
      <TajPhoto />
    </header>
  );
}

/** Free Taj Mahal photo (see invitation.tajPhoto), warmed to match the theme. Falls back to the drawing. */
function TajPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <Palace className="relative mx-auto mt-4 w-full max-w-xl" />;
  return (
    <figure className="taj-photo">
      <img
        src={invitation.tajPhoto.src}
        alt="The Taj Mahal and its reflecting pool"
        width={1280}
        height={842}
        decoding="async"
        onError={() => setFailed(true)}
      />
      <div className="taj-photo-glow" aria-hidden="true" />
      <RoseCorner className="taj-rose taj-rose-left" />
      <RoseCorner className="taj-rose taj-rose-right" />
    </figure>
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
    <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-4">
      {parts.map(([label, value]) => (
        <div key={label} className="countdown-tile">
          <p className="font-royal text-3xl font-semibold text-primary sm:text-4xl">
            {now === null ? "--" : value}
          </p>
          <p className="mt-1 font-royal text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[11px]">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

const roman = ["I", "II", "III", "IV", "V"];

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const title = `${event.name} — Faiz & Laraib ${invitation.hashtag}`;
  const downloadIcs = () => {
    const url = URL.createObjectURL(
      new Blob([icsFile(event, title)], { type: "text/calendar" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${event.id}.ics`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return (
    <article className="royal-card relative text-ivory-foreground">
      <RoseCorner className="event-rose event-rose-left" />
      <RoseCorner className="event-rose event-rose-right" />
      <div className="event-head">
        <p className="font-royal text-[10px] uppercase tracking-[0.4em] opacity-90">
          Celebration {roman[index] ?? index + 1}
        </p>
        <p className="mt-1 font-urdu text-2xl" lang="ur">
          {event.urdu}
        </p>
        <h3 className="font-royal text-3xl font-semibold tracking-wide sm:text-4xl">
          {event.name}
        </h3>
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="event-host">
          <p className="font-display text-[1.75rem] font-semibold leading-tight text-balance text-primary sm:text-3xl">
            {[event.host.names].flat().map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mx-auto mt-1.5 max-w-xs text-lg italic leading-snug text-balance text-muted-foreground sm:max-w-md">
            {event.host.invitation}
          </p>
          <GoldDivider className="mx-auto mt-4 w-36" />
        </div>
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
            <p className="font-royal text-xs uppercase tracking-widest text-muted-foreground">
              Dress code
            </p>
            <p>
              <span className="font-semibold">Girls:</span>{" "}
              {event.dressCode.girls}
            </p>
            <p>
              <span className="font-semibold">Boys:</span>{" "}
              {event.dressCode.boys}
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-royal text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            <MapPin className="size-4" /> Get directions
          </a>
          <details className="group relative">
            <summary className="inline-flex w-full cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-secondary px-5 py-3 font-royal text-xs font-semibold uppercase tracking-widest text-secondary">
              <CalendarPlus className="size-4" /> Add to calendar
            </summary>
            <div className="mt-2 grid gap-2 rounded-xl border border-border bg-background p-2 text-sm">
              <a
                className="rounded-lg px-3 py-2 hover:bg-accent"
                href={googleCalendarUrl(event, title)}
                target="_blank"
                rel="noreferrer"
              >
                Google Calendar
              </a>
              <button
                className="rounded-lg px-3 py-2 text-left hover:bg-accent"
                onClick={downloadIcs}
              >
                Apple / Outlook (.ics)
              </button>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}

function Footer() {
  const { groom, bride } = invitation;
  return (
    <footer className="royal-footer">
      <Valance />
      <p className="font-script text-4xl text-gold-light">With love and duas</p>
      <p className="mt-2 font-display text-3xl font-semibold text-[#fffaf1] sm:text-4xl">
        {firstName(groom.name)} &amp; {firstName(bride.name)}
      </p>
      <GoldDivider className="mx-auto mt-5 w-44" />
      <p className="mt-5 font-royal text-2xl tracking-[0.3em] text-gold-light">
        {invitation.hashtag}
      </p>
      <p className="mt-2 text-sm text-[#f1e3c8]">
        Share your moments with our hashtag
      </p>
      <p className="mt-10 text-[11px] leading-relaxed text-[#f1e3c8]/70">
        Taj Mahal photo by{" "}
        <a
          className="underline"
          href={invitation.tajPhoto.sourceUrl}
          target="_blank"
          rel="noreferrer"
        >
          {invitation.tajPhoto.author}
        </a>
        , via Wikimedia Commons,{" "}
        <a
          className="underline"
          href={invitation.tajPhoto.licenseUrl}
          target="_blank"
          rel="noreferrer"
        >
          {invitation.tajPhoto.license}
        </a>{" "}
        (colour-toned).
      </p>
    </footer>
  );
}
