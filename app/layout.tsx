import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  metadataBase: new URL("https://tfabend.org/renew"),
  title: { default: copy("home.meta.title"), template: "%s | RENEW" },
  description: copy("home.meta.description"),
  robots: { index: false, follow: false },
  openGraph: { title: copy("home.meta.title"), description: copy("home.meta.description"), type: "website" },
  twitter: { card: "summary_large_image", title: copy("home.meta.title"), description: copy("home.meta.description") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
