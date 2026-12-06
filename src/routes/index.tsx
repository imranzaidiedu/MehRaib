import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Invitation } from "@/components/invite/Invitation";
import { GuestLinks } from "@/components/invite/GuestLinks";
import { invitation } from "@/config/invitation";

const previewTitle = "Wedding Invitation of Faiz & Laraib";
const previewText =
  "Tap to open your invitation to the Nikah, Mehndi and Wedding Ceremony — December 2026, Multan. #MehRaib";
// When the preview image changes, save it under a new name (og-image-v3.jpg, …) so WhatsApp fetches it again.
const previewImage = `${invitation.siteUrl}og-image-v2.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Faiz & Laraib — Wedding Invitation #MehRaib" },
      {
        name: "description",
        content:
          "You're invited to the Nikah, Mehndi and Wedding of Faiz Ali Mehdi & Laraib Ali, December 2026, Multan.",
      },
      // Link preview shown by WhatsApp and other apps when a guest link is shared.
      { property: "og:title", content: previewTitle },
      { property: "og:description", content: previewText },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: invitation.hashtag },
      { property: "og:url", content: invitation.siteUrl },
      { property: "og:image", content: previewImage },
      { property: "og:image:secure_url", content: previewImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Wedding invitation of Faiz & Laraib — tap to open",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: previewTitle },
      { name: "twitter:description", content: previewText },
      { name: "twitter:image", content: previewImage },
    ],
  }),
  component: Home,
});

// "?links" shows the host's list of personal guest links instead of the invitation.
function Home() {
  const [links, setLinks] = useState(false);
  useEffect(
    () => setLinks(new URLSearchParams(window.location.search).has("links")),
    [],
  );
  return links ? <GuestLinks /> : <Invitation />;
}
