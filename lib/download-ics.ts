import { copy } from "@/content/copy";

export function buildIcs() {
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RENEW//Event//EN", "BEGIN:VEVENT", "UID:renew-20261003@tfabend.org", "DTSTAMP:20260823T000000Z", "DTSTART;VALUE=DATE:20261003", "DTEND;VALUE=DATE:20261004", `SUMMARY:${copy("global.brand.name")} — ${copy("global.brand.descriptor")}`, `LOCATION:${copy("event.venue")}, ${copy("event.address")}`, `DESCRIPTION:${copy("home.details.body")} ${copy("event.email")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
