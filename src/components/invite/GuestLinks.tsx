import { useEffect, useState } from "react";
import { invitation } from "@/config/invitation";
import { fetchGuests, type Guest } from "@/lib/guests";

export function GuestLinks() {
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState("");
  useEffect(() => {
    fetchGuests(invitation.sheetId, invitation.sheetNameColumn, invitation.sheetColumns).then(setGuests).catch(() => setError(true));
  }, []);
  const linkFor = (g: Guest) => `${window.location.origin}${import.meta.env.BASE_URL}?guest=${encodeURIComponent(g.name)}`;
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="font-script text-5xl text-gold">Guest links</h1>
      <p className="mt-2 text-muted-foreground">Each link opens the invitation with that guest's name and only the events they're invited to.</p>
      {error && <p className="mt-6 text-destructive">Couldn't read the guest sheet. Make sure it's shared as "Anyone with the link".</p>}
      {!guests && !error && <p className="mt-6">Loading…</p>}
      <ul className="mt-6 divide-y divide-border">
        {guests?.map((g) => (
          <li key={g.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{g.name}</p>
              <p className="text-sm text-muted-foreground">
                {invitation.events.filter((e) => g.seats[e.id]).map((e) => `${e.name} (${g.seats[e.id]})`).join(" · ")}
              </p>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(linkFor(g)).then(() => setCopied(g.name))}
              className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              {copied === g.name ? "Copied" : "Copy link"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
