import type { Metadata } from "next";
import { SITE_NAME, SITE_ORIGIN } from "@/config/site";
import type { EditorialFaq } from "@/types/hospitality";

export const DEFAULT_SOCIAL_IMAGE = {
  url: new URL("/opengraph-image.png", SITE_ORIGIN).href,
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Choice2stayhotels — Luxury Hotels & Resorts Across India",
};

export interface OgImageInput {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  type?: string;
}

interface PageMetadata {
  path: string;
  title: string;
  description: string;
  image?: OgImageInput;
  keywords?: string[];
  noIndex?: boolean;
}

function formatSocialTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function pageMetadata({
  path,
  title,
  description,
  image,
  keywords,
  noIndex = false,
}: PageMetadata): Metadata {
  const url = new URL(path, SITE_ORIGIN).href;
  const socialTitle = formatSocialTitle(title);
  const resolvedImageUrl = image
    ? image.url.startsWith("http")
      ? image.url
      : new URL(image.url, SITE_ORIGIN).href
    : undefined;
  const ogImage = image
    ? {
        url: resolvedImageUrl!,
        width: image.width ?? 1200,
        height: image.height ?? 630,
        alt: image.alt,
        ...(image.type ? { type: image.type } : {}),
      }
    : DEFAULT_SOCIAL_IMAGE;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
  };
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: new URL(item.href, SITE_ORIGIN).href,
    })),
  };
}

export function faqJsonLd(faqs: EditorialFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
