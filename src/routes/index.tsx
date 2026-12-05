import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Invitation } from "@/components/invite/Invitation";
import { GuestLinks } from "@/components/invite/GuestLinks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Faiz & Laraib — Wedding Invitation #MehRaib" },
      { name: "description", content: "You're invited to the Nikah, Mehndi and Wedding of Faiz Ali Mehdi & Laraib Ali, December 2026, Multan." },
      { property: "og:title", content: "Faiz & Laraib — Wedding Invitation" },
      { property: "og:description", content: "Join us in Multan, December 2026. #MehRaib" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

// "?links" shows the host's list of personal guest links instead of the invitation.
function Home() {
  const [links, setLinks] = useState(false);
  useEffect(() => setLinks(new URLSearchParams(window.location.search).has("links")), []);
  return links ? <GuestLinks /> : <Invitation />;
}
