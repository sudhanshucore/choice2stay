import type { Metadata } from "next";
import { SITE_NAME, SITE_ORIGIN } from "@/config/site";

const socialImage = {
  url: new URL("/opengraph-image.png", SITE_ORIGIN).href,
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Choice2stayhotels, Luxury Hotels & Resorts in India, beside an illustrated Indian resort courtyard at dusk",
};

interface PageMetadata {
  path: string;
  title: string;
  description: string;
}

export function pageMetadata({ path, title, description }: PageMetadata): Metadata {
  const url = new URL(path, SITE_ORIGIN).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { "max-image-preview": "large" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
