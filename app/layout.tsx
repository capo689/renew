import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { copy } from "@/content/copy";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, ORGANIZATION_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: copy("home.meta.title"),
  description: copy("home.meta.description"),
  applicationName: "RENEW",
  authors: [{ name: ORGANIZATION_NAME, url: SITE_URL }],
  creator: ORGANIZATION_NAME,
  publisher: ORGANIZATION_NAME,
  category: "Community event",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { title: copy("home.meta.title"), description: copy("home.meta.description"), url: SITE_URL, siteName: SITE_NAME, locale: "en_US", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "RENEW — Nothing Wasted. Potential Revealed. October 3, 2026 in Bend, Oregon." }] },
  twitter: { card: "summary_large_image", title: copy("home.meta.title"), description: copy("home.meta.description"), images: [{ url: "/og.png", alt: "RENEW — Nothing Wasted. Potential Revealed. October 3, 2026 in Bend, Oregon." }] },
};

const websiteSchema = [
  { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, alternateName: "RENEW", url: SITE_URL, inLanguage: "en-US", publisher: { "@id": `${SITE_URL}/#organization` } },
  { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: ORGANIZATION_NAME, alternateName: "RENEW", url: SITE_URL, email: "renew@tfabend.org", telephone: "+1-541-350-1200", image: absoluteUrl("/og.png"), address: { "@type": "PostalAddress", streetAddress: "2550 NE Butler Market Road", addressLocality: "Bend", addressRegion: "OR", addressCountry: "US" } },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StructuredData data={websiteSchema} />{children}</body></html>;
}
