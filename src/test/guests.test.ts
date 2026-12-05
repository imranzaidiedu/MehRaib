import { describe, expect, it } from "vitest";
import { findGuest, parseCsv, parseEventsParam, rowsToGuests } from "@/lib/guests";

const csv = `"Names","Shalima","Mehndi","Nikah"\n"Imran","4","4","2"\n"Jafar chachu","4","4",""\n"kaka immi","2","",""\n"Nobody","","",""`;
const cols = { nikah: "Nikah", mehndi: "Mehndi", wedding: "Shalima" } as const;

describe("guest list", () => {
  const guests = rowsToGuests(parseCsv(csv), "Names", { ...cols });
  it("invites to all three events with seats", () => {
    expect(findGuest(guests, "imran")?.seats).toEqual({ nikah: 2, mehndi: 4, wedding: 4 });
  });
  it("blank cell means not invited", () => {
    expect(findGuest(guests, "Jafar Chachu")?.seats).toEqual({ mehndi: 4, wedding: 4 });
    expect(findGuest(guests, "kaka immi")?.seats).toEqual({ wedding: 2 });
  });
  it("guest with no events is dropped", () => {
    expect(findGuest(guests, "Nobody")).toBeUndefined();
  });
  it("events param keeps only known events", () => {
    expect(parseEventsParam("nikah, Wedding,foo", ["nikah", "mehndi", "wedding"])).toEqual(["nikah", "wedding"]);
  });
});
