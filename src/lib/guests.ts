import type { EventId } from "@/config/invitation";

export interface Guest {
  name: string;
  /** seats per invited event */
  seats: Partial<Record<EventId, number>>;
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

export function rowsToGuests(
  rows: string[][],
  nameColumn: string,
  columns: Record<EventId, string>,
): Guest[] {
  const [header, ...body] = rows;
  if (!header) return [];
  const norm = (s: string) => s.trim().toLowerCase();
  const nameIdx = header.findIndex((h) => norm(h) === norm(nameColumn));
  if (nameIdx < 0) return [];
  const idx = Object.fromEntries(
    (Object.keys(columns) as EventId[]).map((id) => [id, header.findIndex((h) => norm(h) === norm(columns[id]))]),
  ) as Record<EventId, number>;
  return body
    .map((r) => {
      const name = (r[nameIdx] ?? "").trim();
      const seats: Guest["seats"] = {};
      for (const id of Object.keys(idx) as EventId[]) {
        const n = parseInt(r[idx[id]] ?? "", 10);
        if (idx[id] >= 0 && Number.isFinite(n) && n > 0) seats[id] = n;
      }
      return { name, seats };
    })
    .filter((g) => g.name && Object.keys(g.seats).length > 0);
}

export function findGuest(guests: Guest[], name: string): Guest | undefined {
  const key = name.trim().toLowerCase();
  return guests.find((g) => g.name.toLowerCase() === key);
}

/** Manual override: ?events=nikah,mehndi */
export function parseEventsParam(value: string | null, valid: EventId[]): EventId[] {
  if (!value) return [];
  return value.split(",").map((s) => s.trim().toLowerCase()).filter((s): s is EventId => valid.includes(s as EventId));
}

export async function fetchGuests(sheetId: string, nameColumn: string, columns: Record<EventId, string>) {
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`);
  if (!res.ok) throw new Error(`Sheet ${res.status}`);
  return rowsToGuests(parseCsv(await res.text()), nameColumn, columns);
}
