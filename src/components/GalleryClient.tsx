"use client";

import { useMemo, useState } from "react";
import { LightboxGallery } from "./LightboxGallery";
import { GalleryPhoto } from "@/types/hospitality";
import { ACTIVE_LOCATIONS } from "@/data/locations";

interface GalleryClientProps {
  photos: GalleryPhoto[];
}

export function GalleryClient({ photos }: GalleryClientProps) {
  const [activeCat, setActiveCat] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...ACTIVE_LOCATIONS.map((l) => l.name)],
    []
  );

  const filteredPhotos = useMemo(() => {
    if (activeCat === "All") return photos;
    return photos.filter((p) => p.category === activeCat);
  }, [activeCat, photos]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter gallery photos by destination"
        className="mb-10 -mx-6 flex flex-nowrap gap-2 overflow-x-auto border-y border-[rgba(26,26,26,0.12)] px-6 py-4 no-scrollbar md:mx-0 md:flex-wrap md:px-0"
      >
        {categories.map((cat) => {
          const isActive = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCat(cat)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                isActive
                  ? "bg-[#161616] text-[#FAF8F5]"
                  : "border border-[rgba(26,26,26,0.14)] bg-transparent text-[#66605A] hover:border-[#A68966] hover:text-[#1A1A1A]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <LightboxGallery photos={filteredPhotos} columns="grid" />
    </div>
  );
}
