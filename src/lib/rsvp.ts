import type { EventId } from "@/config/invitation";

export type RsvpAnswer = "yes" | "no";

/** The destination sheet has exactly two columns: Name and Number of guests. */
export function buildRsvpPayload(
  name: string,
  answers: Partial<Record<EventId, RsvpAnswer>>,
  guestCount: number,
): Record<string, string> {
  const attending = Object.values(answers).some((answer) => answer === "yes");
  return {
    name: name.trim(),
    numberOfGuests: String(attending ? Math.max(1, Math.round(guestCount)) : 0),
  };
}
