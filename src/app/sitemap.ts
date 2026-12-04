import type { MetadataRoute } from "next";
import { destinationPath, hotelPath, SITE_ORIGIN } from "@/config/site";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/destinations", changeFrequency: "weekly", priority: 0.9 },
    { path: "/weddings", changeFrequency: "monthly", priority: 0.8 },
    { path: "/corporate-events", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/upcoming", changeFrequency: "monthly", priority: 0.7 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
    { path: "/booking", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  ];

  return [
    ...staticEntries.map((entry) => ({
      url: new URL(entry.path, SITE_ORIGIN).href,
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...ACTIVE_LOCATIONS.map((location) => ({
      url: new URL(destinationPath(location.slug), SITE_ORIGIN).href,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...HOTELS.map((hotel) => ({
      url: new URL(hotelPath(hotel.locationSlug, hotel.slug), SITE_ORIGIN).href,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
