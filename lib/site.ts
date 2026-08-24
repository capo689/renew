import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://renew-murex.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "RENEW — A Second Life Community Event";
export const ORGANIZATION_NAME = "The Fellowship at Bend";

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function pageMetadata({ title, description, path, image, imageAlt }: { title: string; description: string; path: string; image?: string; imageAlt?: string }): Metadata {
  const url = absoluteUrl(path);
  const images = image ? [{ url: absoluteUrl(image), alt: imageAlt || title }] : [];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_US", type: "website", images },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: images.map(({ url: imageUrl, alt }) => ({ url: imageUrl, alt })) },
  };
}
