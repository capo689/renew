import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const routes = [
  ["/", 1, "weekly"],
  ["/event-details", .95, "weekly"],
  ["/get-involved", .9, "weekly"],
  ["/donate", .9, "weekly"],
  ["/second-life-challenge", .85, "weekly"],
  ["/volunteer", .9, "weekly"],
  ["/businesses-mentors", .9, "weekly"],
  ["/renew-market", .8, "weekly"],
  ["/accessibility", .3, "monthly"],
  ["/privacy", .2, "monthly"],
  ["/terms", .2, "monthly"],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: new Date("2026-08-31"), changeFrequency, priority }));
}
