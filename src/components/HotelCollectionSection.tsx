"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";

export function HotelCollectionSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleHotels = useMemo(() => {
    if (activeFilter === "all") return HOTELS;
    return HOTELS.filter((h) => h.locationSlug === activeFilter);
  }, [activeFilter]);

  return (
    <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                02.
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                OUR COLLECTION
              </span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-6xl">
              Curated hotels across{" "}
              <em className="italic text-[#A68966]">seven destinations.</em>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#66605A]">
              Explore eleven distinct retreats—each rooted in regional architecture, unhurried hospitality, and natural stillness.
            </p>
          </div>

          <Link
            href="/destinations"
            className="inline-flex shrink-0 items-center gap-2 border-b border-[rgba(26,26,26,0.28)] pb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
          >
            VIEW ALL DESTINATIONS ↗
          </Link>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter collection by destination"
          className="mt-10 -mx-6 flex flex-nowrap gap-2 overflow-x-auto border-y border-[rgba(26,26,26,0.12)] px-6 py-4 no-scrollbar md:mx-0 md:flex-wrap md:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
              activeFilter === "all"
                ? "bg-[#161616] text-[#FAF8F5]"
                : "border border-[rgba(26,26,26,0.14)] bg-transparent text-[#66605A] hover:border-[#A68966] hover:text-[#1A1A1A]"
            }`}
          >
            All ({HOTELS.length})
          </button>

          {ACTIVE_LOCATIONS.map((loc) => {
            const isActive = activeFilter === loc.slug;
            return (
              <button
                key={loc.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(loc.slug)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "bg-[#161616] text-[#FAF8F5]"
                    : "border border-[rgba(26,26,26,0.14)] bg-transparent text-[#66605A] hover:border-[#A68966] hover:text-[#1A1A1A]"
                }`}
              >
                {loc.name}
              </button>
            );
          })}
        </div>

        {/* Numbered Editorial Property Cards */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleHotels.map((hotel, idx) => (
            <motion.article
              key={hotel.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]"
            >
              <div>
                <Link
                  href={`/destinations/${hotel.locationSlug}/${hotel.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-[#F2EDE4]"
                >
                  <Image
                    src={hotel.heroImage}
                    alt={`${hotel.name} in ${hotel.locationName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                    CHOICE2STAY / {hotel.index}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-[#161616]/85 px-3 py-1 text-[10px] tracking-[0.14em] text-[#FAF8F5]">
                    From {hotel.startingTariff}
                  </span>
                </Link>

                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                      {hotel.locationName}
                    </span>
                    <span className="font-serif text-lg text-[#A68966]">
                      {hotel.index}.
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                    <Link href={`/destinations/${hotel.locationSlug}/${hotel.slug}`}>
                      {hotel.name}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#66605A]">
                    {hotel.shortHighlight}
                  </p>

                  {/* Minimal Amenity Glyphs */}
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[rgba(26,26,26,0.08)] pt-4 text-[11px] text-[#66605A]">
                    {hotel.amenityGlyphs.slice(0, 3).map((item) => (
                      <span key={item.label} className="inline-flex items-center gap-1.5">
                        <span className="text-[#A68966]" aria-hidden="true">
                          {item.glyph}
                        </span>
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dual Editorial CTAs */}
              <div className="flex items-center justify-between border-t border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]/55 px-6 py-4 text-[10px] font-medium uppercase tracking-[0.18em]">
                <Link
                  href={`/destinations/${hotel.locationSlug}/${hotel.slug}`}
                  className="text-[#1A1A1A] transition-colors hover:text-[#A68966]"
                >
                  EXPLORE PROPERTY ↗
                </Link>
                <Link
                  href={`/destinations/${hotel.locationSlug}`}
                  className="text-[#66605A] transition-colors hover:text-[#1A1A1A]"
                >
                  VIEW LOCATION ↗
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
