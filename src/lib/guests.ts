import type { EventId } from "@/config/invitation";

export interface Guest {
  name: string;
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/** The Invitation worksheet is a headerless, single-column list of names. */
export function invitationRowsToGuests(rows: string[][]): Guest[] {
  return rows
    .map((row) => ({ name: (row[0] ?? "").trim() }))
    .filter((guest) => guest.name.length > 0);
}

export function findGuest(guests: Guest[], name: string): Guest | undefined {
  const key = name.trim().toLowerCase();
  return guests.find((guest) => guest.name.toLowerCase() === key);
}

/** Manual override retained for custom combinations: ?events=nikah,mehndi */
export function parseEventsParam(value: string | null, valid: EventId[]): EventId[] {
  if (!value) return [];
  return value.split(",").map((s) => s.trim().toLowerCase()).filter((s): s is EventId => valid.includes(s as EventId));
}

/** Public invitation groups: 1 = Nikah, 2 = Mehndi + Wedding, 3 = Wedding. */
export function parseEventValue(value: string | null, valid: EventId[]): EventId[] {
  const groups: Record<string, EventId[]> = {
    "1": ["nikah"],
    "2": ["mehndi", "wedding"],
    "3": ["wedding"],
  };
  return (value ? groups[value] : undefined)?.filter((id) => valid.includes(id)) ?? [];
}

export async function fetchInvitationGuests(sheetId: string, sheetName: string): Promise<Guest[]> {
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`);
  if (!res.ok) throw new Error(`Sheet ${res.status}`);
  return invitationRowsToGuests(parseCsv(await res.text()));
}
