import type { MetadataRoute } from "next";
import { destinationPath, hotelPath, SITE_ORIGIN } from "@/config/site";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/destinations",
    "/upcoming",
    "/weddings",
    "/corporate-events",
    "/gallery",
    "/booking",
    "/contact",
    ...ACTIVE_LOCATIONS.map((location) => destinationPath(location.slug)),
    ...HOTELS.map((hotel) => hotelPath(hotel.locationSlug, hotel.slug)),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE_ORIGIN).href }));
}
