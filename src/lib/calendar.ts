import type { WeddingEvent } from "@/config/invitation";

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function eventRange(e: WeddingEvent) {
  const start = new Date(e.start);
  return { start, end: new Date(start.getTime() + e.durationHours * 3600_000) };
}

export function googleCalendarUrl(e: WeddingEvent, title: string) {
  const { start, end } = eventRange(e);
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: e.venue,
    details: `Dress code — Girls: ${e.dressCode.girls}. Boys: ${e.dressCode.boys}.\nDirections: ${e.mapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function icsFile(e: WeddingEvent, title: string) {
  const { start, end } = eventRange(e);
  const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MehRaib//Invitation//EN", "BEGIN:VEVENT",
    `UID:${e.id}-${fmt(start)}@mehraib`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(title)}`, `LOCATION:${esc(e.venue)}`, `DESCRIPTION:${esc(e.mapsUrl)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
