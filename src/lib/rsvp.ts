import type { EventId } from "@/config/invitation";

export type RsvpAnswer = "yes" | "no";

/**
 * The destination sheet has two columns: Name and Number of guests. Guests no longer
 * choose a party size, so the second column records 1 when they accept any event and
 * 0 when they decline every event shown to them.
 */
export function buildRsvpPayload(
  name: string,
  answers: Partial<Record<EventId, RsvpAnswer>>,
): Record<string, string> {
  const attending = Object.values(answers).some((answer) => answer === "yes");
  return {
    name: name.trim(),
    numberOfGuests: attending ? "1" : "0",
  };
}
