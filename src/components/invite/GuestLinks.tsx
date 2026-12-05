import { useEffect, useState } from "react";
import { invitation } from "@/config/invitation";
import { fetchInvitationGuests, parseEventValue, type Guest } from "@/lib/guests";

const groups = [
  { value: "", label: "All events" },
  { value: "1", label: "1 · Nikah" },
  { value: "2", label: "2 · Mehndi + Wedding" },
  { value: "3", label: "3 · Wedding" },
];
const allIds = invitation.events.map((event) => event.id);

export function GuestLinks() {
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState("");
  const [value, setValue] = useState("");

  useEffect(() => {
    fetchInvitationGuests(invitation.sheetId, invitation.sheetName).then(setGuests).catch(() => setError(true));
  }, []);

  const linkFor = (guest: Guest) => {
    const params = new URLSearchParams({ guest: guest.name });
    if (value) params.set("value", value);
    return `${window.location.origin}${import.meta.env.BASE_URL}?${params.toString()}`;
  };
  const selectedIds = value ? parseEventValue(value, allIds) : allIds;
  const selectedEvents = invitation.events.filter((event) => selectedIds.includes(event.id));

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="font-script text-5xl text-gold">Guest links</h1>
      <p className="mt-2 text-muted-foreground">Choose an invitation group, then copy a personal link for each name from the Invitation worksheet.</p>
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Invitation event group">
        {groups.map((group) => (
          <button
            key={group.value}
            aria-pressed={value === group.value}
            onClick={() => { setValue(group.value); setCopied(""); }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${value === group.value ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}
          >
            {group.label}
          </button>
        ))}
      </div>
      {error && <p className="mt-6 text-destructive">Couldn't read the Invitation worksheet. Make sure the sheet is shared as "Anyone with the link".</p>}
      {!guests && !error && <p className="mt-6">Loading…</p>}
      <ul className="mt-6 divide-y divide-border">
        {guests?.map((guest) => (
          <li key={guest.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
            <div className="min-w-0">
              <p className="text-lg font-semibold">{guest.name}</p>
              <p className="text-sm text-muted-foreground">{selectedEvents.map((event) => event.name).join(" · ")}</p>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(linkFor(guest)).then(() => setCopied(guest.name))}
              className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              {copied === guest.name ? "Copied" : "Copy link"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
