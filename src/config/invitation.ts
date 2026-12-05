// Edit everything about the invitation here.
export type EventId = "nikah" | "mehndi" | "wedding";

export interface WeddingEvent {
  id: EventId;
  name: string;
  urdu: string;
  /** ISO start in Pakistan time */
  start: string;
  durationHours: number;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  dressCode: { girls: string; boys: string };
  mapsUrl: string;
}

export const invitation = {
  groom: { name: "Faiz Ali Mehdi", parents: "Mr. & Mrs. Syed Azhar Hussain" },
  bride: { name: "Laraib Ali", parents: "Mr. & Mrs. Zahid Ali" },
  hashtag: "#MehRaib",
  city: "Multan",
  /** Drop an audio file in /public and point to it (relative to the site root). */
  musicUrl: "music.mp3",
  /** Public Google Sheet with the guest list (shared "anyone with the link"). */
  sheetId: "1Q3yAgLNuIk8Rvs-YWpqs1iklvADb8OKR0v2C1-vfZvU",
  /** Sheet column header for guest names, and per-event seat columns. Blank/0 = not invited. */
  sheetNameColumn: "Names",
  sheetColumns: { nikah: "Nikah", mehndi: "Mehndi", wedding: "Shalima" } as Record<EventId, string>,
  /** Google Apps Script web-app URL that records RSVPs (see docs/rsvp-apps-script.gs). */
  rsvpEndpoint: "",
  events: [
    {
      id: "nikah",
      name: "Nikah",
      urdu: "نکاح",
      start: "2026-12-24T11:00:00+05:00",
      durationHours: 3,
      dateLabel: "Thursday, 24 December 2026",
      timeLabel: "11:00 AM",
      venue: "Haiderya Imam Bargah, Gulgasht, Multan",
      dressCode: {
        girls: "Dull pink gharara paired with a short shirt",
        boys: "White kurta shalwar with a waistcoat in light brown, golden or beige shades",
      },
      mapsUrl: "https://maps.app.goo.gl/5uAPzCnhVGeapq7n6",
    },
    {
      id: "mehndi",
      name: "Mehndi",
      urdu: "مہندی",
      start: "2026-12-25T18:30:00+05:00",
      durationHours: 4,
      dateLabel: "Friday, 25 December 2026",
      timeLabel: "6:30 PM",
      venue: "Playground Rehmania Masjid, Y-Block, New Multan, Multan, Pakistan",
      dressCode: { girls: "Mukesh work dresses", boys: "White kameez shalwar with a brown shawl" },
      mapsUrl: "https://maps.app.goo.gl/kytW8YfgHQqkkCKV9",
    },
    {
      id: "wedding",
      name: "Wedding",
      urdu: "شادی",
      start: "2026-12-27T13:00:00+05:00",
      durationHours: 4,
      dateLabel: "Sunday, 27 December 2026",
      timeLabel: "1:00 PM",
      venue: "Green Land Farmhouse and Banquet Hall, MPS Road, Dhabdwala, Multan, Pakistan",
      dressCode: { girls: "Maxi dress", boys: "3 piece suit" },
      mapsUrl: "https://maps.app.goo.gl/yLdzQjSowU36X5zq7",
    },
  ] satisfies WeddingEvent[],
};
