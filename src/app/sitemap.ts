import type { MetadataRoute } from "next";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";

const BASE_URL = "https://www.choice2stayhotels.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/destinations",
    "/upcoming",
    "/weddings",
    "/corporate-events",
    "/gallery",
    "/booking",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const locationRoutes = ACTIVE_LOCATIONS.map((loc) => ({
    url: `${BASE_URL}/destinations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const hotelRoutes = HOTELS.map((hotel) => ({
    url: `${BASE_URL}/destinations/${hotel.locationSlug}/${hotel.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...locationRoutes, ...hotelRoutes];
}
