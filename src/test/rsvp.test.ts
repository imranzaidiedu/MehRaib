import { describe, expect, it } from "vitest";
import { buildRsvpPayload } from "@/lib/rsvp";

describe("RSVP sheet payload", () => {
  it("puts the guest name and selected party size in the two destination fields", () => {
    expect(buildRsvpPayload(" Imran ", { nikah: "yes" }, 4)).toEqual({ name: "Imran", numberOfGuests: "4" });
  });

  it("records zero guests when every event is declined", () => {
    expect(buildRsvpPayload("Imran", { mehndi: "no", wedding: "no" }, 4)).toEqual({ name: "Imran", numberOfGuests: "0" });
  });
});
