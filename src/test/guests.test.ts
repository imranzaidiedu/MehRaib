import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchInvitationGuests, findGuest, invitationRowsToGuests, parseCsv, parseEventsParam, parseEventValue } from "@/lib/guests";

const valid = ["nikah", "mehndi", "wedding"] as const;

afterEach(() => vi.unstubAllGlobals());

describe("Invitation worksheet guest list", () => {
  it("reads a headerless single-column list and skips blank rows", () => {
    const guests = invitationRowsToGuests(parseCsv("Syed Jaffar Abbas with Family\n\nImran Kazmi with Family\n"));
    expect(guests).toEqual([{ name: "Syed Jaffar Abbas with Family" }, { name: "Imran Kazmi with Family" }]);
    expect(findGuest(guests, "imran kazmi with family")?.name).toBe("Imran Kazmi with Family");
  });

  it("requests only the Invitation worksheet", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("Imran Kazmi with Family\n"));
    vi.stubGlobal("fetch", fetchMock);
    await fetchInvitationGuests("workbook-id", "Invitation");
    const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
    expect(url.searchParams.get("sheet")).toBe("Invitation");
    expect(url.pathname).toBe("/spreadsheets/d/workbook-id/gviz/tq");
  });
});

describe("event filters", () => {
  it("value 1 shows only Nikah", () => {
    expect(parseEventValue("1", [...valid])).toEqual(["nikah"]);
  });
  it("value 2 shows Mehndi and Wedding", () => {
    expect(parseEventValue("2", [...valid])).toEqual(["mehndi", "wedding"]);
  });
  it("value 3 shows only Wedding", () => {
    expect(parseEventValue("3", [...valid])).toEqual(["wedding"]);
  });
  it("missing or invalid values do not restrict events", () => {
    expect(parseEventValue(null, [...valid])).toEqual([]);
    expect(parseEventValue("4", [...valid])).toEqual([]);
  });
  it("events param keeps only known events", () => {
    expect(parseEventsParam("nikah, Wedding,foo", [...valid])).toEqual(["nikah", "wedding"]);
  });
});
