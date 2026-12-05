import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { WeddingEvent } from "@/config/invitation";

export function VenueMap({ events }: { events: WeddingEvent[] }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: LeafletMap | undefined;
    let cancelled = false;

    const initialise = async () => {
      const L = await import("leaflet");
      if (cancelled || !container.current || !events.length) return;
      map = L.map(container.current, { scrollWheelZoom: false });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const points = events.map((event) => {
        const point: [number, number] = [event.coordinates.lat, event.coordinates.lng];
        const index = events.indexOf(event);
        L.marker(point, {
          title: event.name,
          icon: L.divIcon({
            className: `venue-marker ${index % 2 ? "venue-marker-green" : ""}`,
            html: `<span class="venue-marker-pin"><span>${index + 1}</span></span>`,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
          }),
        })
          .addTo(map!)
          .bindPopup(`<strong>${event.name}</strong><br>${event.venue}`);
        return point;
      });

      if (points.length === 1 && points[0]) map.setView(points[0], 16);
      else if (points.length) map.fitBounds(L.latLngBounds(points), { padding: [42, 42], maxZoom: 15 });
      window.setTimeout(() => map?.invalidateSize(), 0);
    };

    void initialise();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [events]);

  return (
    <section id="venue-map" className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elegant">
      <div className="p-6 text-center sm:p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Find your way</p>
        <h2 className="mt-2 font-script text-5xl leading-tight text-gold">Venue map</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {events.length === 1 ? "The venue for your celebration" : `All ${events.length} celebration venues on one map`}
        </p>
      </div>
      <div ref={container} className="h-[340px] w-full border-y border-border" role="region" aria-label="Map of invited event venues" />
      <ul className="grid flex-1 content-start gap-3 p-5">
        {events.map((event, index) => (
          <li key={event.id} className="flex items-start gap-3 text-left">
            <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${index % 2 ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}>
              {index + 1}
            </span>
            <div className="min-w-0">
              <a href={event.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-primary underline decoration-border underline-offset-4">
                {event.name} <MapPin className="size-3.5" />
              </a>
              <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{event.venue}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
