"use client";

import { useEffect, useRef } from "react";
import { copy } from "@/content/copy";

const venuePosition: [number, number] = [44.0843495, -121.2652629];
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=2550%20NE%20Butler%20Market%20Road%2C%20Bend%2C%20Oregon";

export function RenewVenueMap() {
  const mapNode = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapNode.current) return;

    let disposed = false;
    let map: import("leaflet").Map | undefined;

    void import("leaflet").then((L) => {
      if (disposed || !mapNode.current) return;

      map = L.map(mapNode.current, {
        center: venuePosition,
        zoom: 15,
        zoomControl: false,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      const icon = L.divIcon({
        className: "renew-map-marker",
        html: '<span class="renew-map-marker__pin"><span class="renew-map-marker__word">RENEW<span class="renew-map-marker__dot">•</span></span></span>',
        iconSize: [88, 100],
        iconAnchor: [44, 96],
        popupAnchor: [0, -88],
      });

      const marker = L.marker(venuePosition, {
        icon,
        title: copy("event.venue"),
        alt: copy("event.venue"),
      }).addTo(map);

      const popup = document.createElement("div");
      popup.className = "renew-map-popup";

      const venue = document.createElement("strong");
      venue.dataset.copyId = "event.venue";
      venue.textContent = copy("event.venue");

      const address = document.createElement("span");
      address.dataset.copyId = "event.address";
      address.textContent = copy("event.address");

      const link = document.createElement("a");
      link.dataset.copyId = "details.directions.cta";
      link.href = directionsUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = copy("details.directions.cta");

      popup.append(venue, address, link);
      marker.bindPopup(popup, { closeButton: false, offset: [0, -2] }).openPopup();
    });

    return () => {
      disposed = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="renew-map-shell">
      <div
        ref={mapNode}
        className="renew-map-canvas"
        role="region"
        aria-label={copy("details.directions.title")}
        tabIndex={0}
      />
      <div className="renew-map-legend">
        <span className="renew-map-legend__pin" aria-hidden="true">R<span>•</span></span>
        <span><strong data-copy-id="event.venue">{copy("event.venue")}</strong><small data-copy-id="event.address">{copy("event.address")}</small></span>
      </div>
    </div>
  );
}
