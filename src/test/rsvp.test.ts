import { describe, expect, it } from "vitest";
import { buildRsvpPayload } from "@/lib/rsvp";

describe("RSVP sheet payload", () => {
  it("records 1 when the guest accepts any event", () => {
    expect(buildRsvpPayload(" Imran ", { nikah: "yes" })).toEqual({
      name: "Imran",
      numberOfGuests: "1",
    });
    expect(buildRsvpPayload("Imran", { mehndi: "no", wedding: "yes" })).toEqual(
      { name: "Imran", numberOfGuests: "1" },
    );
  });

  it("records 0 when every event is declined", () => {
    expect(buildRsvpPayload("Imran", { mehndi: "no", wedding: "no" })).toEqual({
      name: "Imran",
      numberOfGuests: "0",
    });
  });
});
