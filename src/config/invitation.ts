// Edit everything about the invitation here.

/** True for the /MG/ copy of the site; use it for the few things that differ between copies. */
export const isMgCopy: boolean = __MG_COPY__;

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
  /** Saved from the venue's Google Maps link; used by the on-page map. */
  coordinates: { lat: number; lng: number };
  dressCode: { girls: string; boys: string };
  mapsUrl: string;
  /**
   * Who is hosting this event, shown at the top of its card: the names (one line each
   * when given as a list), then the invitation (plural verb, e.g. "invite", "request").
   */
  host: { names: string | string[]; invitation: string };
}

export const invitation = {
  groom: { name: "Faiz Ali Mehdi", parents: "Mr. & Mrs. Syed Azhar Hussain" },
  bride: { name: "Laraib Ali", parents: "Mr. Zahid Ali" },
  hashtag: "#MehRaib",
  /** Opening words of the invitation under the couple's welcome (the MG copy also names Shah Sahib). */
  blessing: __MG_COPY__
    ? "With the blessings of Allah and Shah Sahib"
    : "With the blessings of Allah",
  /**
   * Public address of this copy of the site: /MehRaib/ or the /MehRaib/MG/ clone, following
   * BASE_PATH at build time. Link previews (WhatsApp etc.) need absolute URLs.
   */
  siteUrl: `https://imranzaidiedu.github.io${import.meta.env.BASE_URL}`,
  city: "Multan",
  /** Drop an audio file in /public and point to it (relative to the site root). */
  musicUrl: "music.mp3",
  /** Public Google Sheet; only this worksheet is read for guest names. */
  sheetId: "1Q3yAgLNuIk8Rvs-YWpqs1iklvADb8OKR0v2C1-vfZvU",
  sheetName: "Invitation",
  /** Google Apps Script web-app URL that records RSVPs (see docs/rsvp-apps-script.gs). */
  /**
   * Free photo used for the Taj Mahal: "Taj Mahal (Edited)" by Yann, edited by Jim Carter,
   * CC BY-SA 4.0, via Wikimedia Commons. Credited in the footer; shown colour-toned.
   */
  tajPhoto: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg",
    author: "Yann, edited by Jim Carter",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Taj_Mahal_(Edited).jpeg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  /**
   * Shown in the RSVP section for guests who have questions, in this order.
   * Pakistani numbers can start with 0 (03xx…); other countries need their + code.
   */
  contacts: [
    { name: "Syed Azhar Hussain", phone: "03007480778" },
    // Each copy lists its own contacts after Syed Azhar Hussain; the other copy's are left out entirely.
    ...(__MG_COPY__
      ? [
          { name: "Syed Hassan Mushtaq Zaidi", phone: "+968 9506 0754" },
          { name: "Syed Tammar Hassan", phone: "+968 9613 2307" },
          { name: "Syed Turab Hassan", phone: "+968 9705 4115" },
        ]
      : [{ name: "Imran Bin Azhar", phone: "03007485852" }]),
  ],
  rsvpEndpoint:
    "https://script.google.com/macros/s/AKfycbwSAHXtjAHaLkldw6M2RhCmc1g4t2Qo-UfIfUrytiLgcYr2ATUd1m-o9DDreh3vubHi3g/exec",
  events: [
    {
      id: "nikah",
      name: "Nikah",
      urdu: "نکاح",
      start: "2026-12-24T11:00:00+05:00",
      durationHours: 3,
      dateLabel: "Thursday, 24 December 2026",
      timeLabel: "11:00 AM",
      venue: "Jamia Masjid Haideria, Gulgasht, Multan",
      coordinates: { lat: 30.2276418, lng: 71.4731266 },
      dressCode: {
        girls: "Dull pink gharara paired with a short shirt",
        boys: "White kurta shalwar with a waistcoat in light brown, golden or beige shades",
      },
      mapsUrl: "https://maps.app.goo.gl/5uAPzCnhVGeapq7n6",
      host: {
        // The MG copy adds Tammar & Sakina on the line above.
        names: __MG_COPY__
          ? ["Tammar & Sakina", "Imran & Masooma"]
          : "Imran & Masooma",
        invitation: "cordially invite you to the Nikah",
      },
    },
    {
      id: "mehndi",
      name: "Mehndi",
      urdu: "مہندی",
      start: "2026-12-25T19:00:00+05:00",
      durationHours: 4,
      dateLabel: "Friday, 25 December 2026",
      timeLabel: "7:00 PM",
      venue: "Rehmania Park, Y-Block, New Multan",
      coordinates: { lat: 30.199433, lng: 71.5137032 },
      dressCode: {
        girls: "Mukesh work dresses",
        boys: "White kameez shalwar with a brown shawl",
      },
      mapsUrl: "https://maps.app.goo.gl/kytW8YfgHQqkkCKV9",
      host: {
        names: "Sakina, Zaira, Fizza & Zara",
        invitation: "warmly invite you to the Mehndi",
      },
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      urdu: "شادی",
      start: "2026-12-27T13:00:00+05:00",
      durationHours: 4,
      dateLabel: "Sunday, 27 December 2026",
      timeLabel: "1:00 PM",
      venue: "Green Land Farmhouse, MPS Road, Multan",
      coordinates: { lat: 30.2489945, lng: 71.5018491 },
      dressCode: { girls: "Maxi dress", boys: "Formal Suit" },
      mapsUrl: "https://maps.app.goo.gl/yLdzQjSowU36X5zq7",
      host: {
        // Non-breaking spaces keep "Syed Azhar Hussain" together on narrow screens.
        names: "Mr. & Mrs. Syed\u00A0Azhar\u00A0Hussain",
        invitation:
          "request the pleasure of your company at the Wedding Ceremony",
      },
    },
  ] satisfies WeddingEvent[],
};
