"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
} from "framer-motion";
import { CalendarDays, MapPin, Building2 } from "lucide-react";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";
import { MEDIA } from "@/data/media";

interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  destination: string;
  property: string;
  headline: string;
  headlineAccent: string;
  subcopy: string;
  href: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "jim-corbett-trinantara",
    image: MEDIA.heroResortTwilight,
    eyebrow: "JIM CORBETT · UTTARAKHAND",
    destination: "Jim Corbett",
    property: "Trinantara Resort & Spa",
    headline: "Stay in the",
    headlineAccent: "moment.",
    subcopy:
      "Poolside twilight gardens, secluded orchard cottages, and unhurried wilderness escapes near Jim Corbett.",
    href: "/destinations/jim-corbett/trinantara-resort-and-spa",
  },
  {
    id: "udaipur-bhairavgarh",
    image: MEDIA.udaipurPalace,
    eyebrow: "UDAIPUR · RAJASTHAN",
    destination: "Udaipur",
    property: "Bhairavgarh Palace Resort",
    headline: "Royal silhouettes on",
    headlineAccent: "eternal horizons.",
    subcopy:
      "Sandstone domes, carved Aravalli terraces, and timeless Mewari hospitality overlooking the City of Lakes.",
    href: "/destinations/udaipur/bhairavgarh-palace-resort",
  },
  {
    id: "rishikesh-holy-vivasa",
    image: MEDIA.rishikeshRiverfront,
    eyebrow: "RISHIKESH · UTTARAKHAND",
    destination: "Rishikesh",
    property: "Hotel Holy Vivasa",
    headline: "Breathe beside the",
    headlineAccent: "sacred current.",
    subcopy:
      "Sunrise yoga terraces, sattvic mountain kitchens, and serene stillness where emerald waters meet the foothills.",
    href: "/destinations/rishikesh/hotel-holy-vivasa",
  },
  {
    id: "jaipur-rajasthali",
    image: MEDIA.jaipurFort,
    eyebrow: "KUKAS - JAIPUR · RAJASTHAN",
    destination: "Kukas - Jaipur",
    property: "Rajasthali Resort & Spa",
    headline: "Sovereign grace along",
    headlineAccent: "the Aravalli ridge.",
    subcopy:
      "Canopy-draped tented villas, rose courtyards, and grand celebrations nestled north of Amber Fort.",
    href: "/destinations/kukas-jaipur/rajasthali-resort-and-spa",
  },
  {
    id: "himachal-sanctuaries",
    image: MEDIA.himalayanPeaks,
    eyebrow: "KASOL & KASAULI · HIMACHAL PRADESH",
    destination: "Kasol / Kasauli",
    property: "Himalayan Sanctuaries",
    headline: "Above the clouds,",
    headlineAccent: "among old pines.",
    subcopy:
      "Kath-Kuni deodar chalets in Parvati Valley and misty cedar verandas built for crisp mountain solitude.",
    href: "/destinations/kasol",
  },
];

const SLIDE_DURATION_MS = 6500;

interface HeroSectionProps {
  todayIso?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
}

export function HeroSection({
  todayIso = "2026-12-04",
  defaultCheckIn = "2026-12-11",
  defaultCheckOut = "2026-12-14",
}: HeroSectionProps) {
  const router = useRouter();

  // Slideshow state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Quick discovery bar state
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const filteredHotels = useMemo(() => {
    if (selectedLocation === "all") return HOTELS;
    return HOTELS.filter((h) => h.locationSlug === selectedLocation);
  }, [selectedLocation]);

  const [selectedHotel, setSelectedHotel] = useState<string>(HOTELS[1].slug);
  const [checkIn, setCheckIn] = useState<string>(defaultCheckIn);
  const [checkOut, setCheckOut] = useState<string>(defaultCheckOut);

  const activeSlide = HERO_SLIDES[currentIndex];
  const slideProgress = useMotionValue(0);

  const goToSlide = useCallback(
    (idx: number) => {
      slideProgress.set(0);
      setCurrentIndex((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
    },
    [slideProgress]
  );

  const nextSlide = useCallback(() => {
    slideProgress.set(0);
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, [slideProgress]);

  const prevSlide = useCallback(() => {
    slideProgress.set(0);
    setCurrentIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }, [slideProgress]);

  useEffect(() => {
    if (isPaused) return;
    const currentProgress = slideProgress.get();
    const remainingSec = Math.max(
      0.05,
      (1 - currentProgress) * (SLIDE_DURATION_MS / 1000)
    );
    const controls = animate(slideProgress, 1, {
      duration: remainingSec,
      ease: "linear",
      onComplete: () => {
        if (slideProgress.get() >= 0.99) {
          nextSlide();
        }
      },
    });
    return () => controls.stop();
  }, [currentIndex, isPaused, nextSlide, slideProgress]);

  const handleLocationChange = (locSlug: string) => {
    setSelectedLocation(locSlug);
    const matching =
      locSlug === "all"
        ? HOTELS
        : HOTELS.filter((h) => h.locationSlug === locSlug);
    if (matching.length > 0) {
      setSelectedHotel(matching[0].slug);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenHotel =
      HOTELS.find((h) => h.slug === selectedHotel) ?? filteredHotels[0];
    const loc = chosenHotel?.locationSlug ?? selectedLocation;
    const params = new URLSearchParams();
    if (loc && loc !== "all") params.set("location", loc);
    if (chosenHotel) params.set("hotel", chosenHotel.slug);
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <section
      aria-label="Choice2stayhotels Featured Sanctuaries"
      className="relative flex min-h-[100svh] lg:min-h-[92dvh] flex-col justify-between overflow-hidden bg-[#161616] text-[#FAF8F5]"
    >
      {/* Full-Bleed Ken Burns Slideshow Layer */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 6.5, ease: "linear" },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={activeSlide.image}
              alt={`${activeSlide.property} in ${activeSlide.destination}`}
              fill
              fetchPriority={currentIndex === 0 ? "high" : undefined}
              loading="eager"
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Refined Dark Editorial Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
      </div>

      {/* Top Row: Live Slide Tag (Desktop Top-Right) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] justify-end px-6 pt-7 md:px-10 lg:px-14">
        <Link
          href={activeSlide.href}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="inline-flex max-w-full items-center gap-2 border border-[#FAF8F5]/25 bg-[#161616]/50 px-3.5 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] backdrop-blur-md transition-colors hover:border-[#C5A47E] hover:text-[#C5A47E] sm:gap-2.5 sm:px-4 sm:text-[10px] sm:tracking-[0.2em]"
        >
          <span className="shrink-0 text-[#C5A47E]">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(HERO_SLIDES.length).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="shrink-0 text-[#FAF8F5]/40">
            —
          </span>
          <span className="truncate">
            {activeSlide.destination} &middot; {activeSlide.property}
          </span>
          <span aria-hidden="true" className="shrink-0">↗</span>
        </Link>
      </div>

      {/* Main Dynamic Editorial Typography */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 py-10 md:px-10 lg:px-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#E6D5BC]">
              <span className="text-[#C5A47E]" aria-hidden="true">
                ✦
              </span>
              CURATED LUXURY STAYS ACROSS INDIA &middot; {activeSlide.eyebrow}
            </span>

            <h1 className="mt-5 font-serif text-4xl font-light leading-[1.04] tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px]">
              {activeSlide.headline}{" "}
              <em className="italic font-normal text-[#DFC39D]">
                {activeSlide.headlineAccent}
              </em>
            </h1>

            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#FAF8F5]/85 md:text-lg">
              {activeSlide.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={activeSlide.href}
                className="inline-flex items-center gap-3 border border-[#FAF8F5] bg-[#FAF8F5] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#161616] transition-colors duration-300 hover:border-[#C5A47E] hover:bg-[#C5A47E] hover:text-[#161616]"
              >
                EXPLORE {activeSlide.destination.toUpperCase()} ↗
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-3 border border-[#FAF8F5]/45 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] backdrop-blur-xs transition-colors duration-300 hover:border-[#C5A47E] hover:text-[#DFC39D]"
              >
                ALL 7 DESTINATIONS ↗
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Area: Minimalist Gold Progress Tracks + Quick Booking Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pb-8 md:px-10 lg:px-14 lg:pb-10">
        {/* Progress Indicators & Subtle Controls Row */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mb-5 flex flex-wrap items-center justify-between gap-4"
        >
          {/* 5 Hairline Gold Progress Tracks */}
          <div
            role="tablist"
            aria-label="Slideshow chapters"
            className="flex items-center gap-2.5 sm:gap-3"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${slide.destination} — ${slide.property}`}
                  onClick={() => goToSlide(idx)}
                  className="group flex min-h-[44px] items-center py-2.5 focus:outline-none"
                >
                  <span className="relative block h-[2px] w-10 overflow-hidden bg-white/25 sm:w-14">
                    {isActive && (
                      <motion.span
                        style={{ scaleX: slideProgress }}
                        className="block h-full w-full origin-left bg-[#C5A47E]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle PREV / NEXT Hairline Controls */}
          <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5]/75">
            <button
              type="button"
              onClick={prevSlide}
              className="inline-flex min-h-[44px] items-center border-b border-transparent px-2 transition-colors hover:border-[#C5A47E] hover:text-[#C5A47E]"
            >
              PREV
            </button>
            <span aria-hidden="true" className="text-[#FAF8F5]/30">
              /
            </span>
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex min-h-[44px] items-center border-b border-transparent px-2 transition-colors hover:border-[#C5A47E] hover:text-[#C5A47E]"
            >
              NEXT
            </button>
          </div>
        </div>

        {/* Elevated Warm Ivory Quick Booking Bar */}
        <form
          onSubmit={handleSubmit}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          aria-label="Quick availability and property discovery"
          className="grid grid-cols-1 border border-[rgba(250,248,245,0.3)] bg-[#FAF8F5]/95 text-[#1A1A1A] shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur-md md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Select Location */}
          <label className="flex min-w-0 flex-col justify-center border-b border-[rgba(26,26,26,0.12)] px-5 py-4 lg:col-span-3 lg:border-b-0 lg:border-r">
            <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
              <MapPin className="h-3 w-3" /> 01. DESTINATION
            </span>
            <select
              value={selectedLocation}
              onChange={(e) => handleLocationChange(e.target.value)}
              className="mt-1.5 min-h-[40px] w-full min-w-0 cursor-pointer bg-transparent font-serif text-base font-medium text-[#1A1A1A] focus:outline-none md:text-lg"
            >
              <option value="all">All 7 Destinations (11 Stays)</option>
              {ACTIVE_LOCATIONS.map((loc) => (
                <option key={loc.slug} value={loc.slug}>
                  {loc.name}
                </option>
              ))}
            </select>
          </label>

          {/* Select Property */}
          <label className="flex min-w-0 flex-col justify-center border-b border-[rgba(26,26,26,0.12)] px-5 py-4 lg:col-span-4 lg:border-b-0 lg:border-r">
            <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
              <Building2 className="h-3 w-3" /> 02. PROPERTY
            </span>
            <select
              value={selectedHotel}
              onChange={(e) => setSelectedHotel(e.target.value)}
              className="mt-1.5 min-h-[40px] w-full min-w-0 cursor-pointer bg-transparent font-serif text-base font-medium text-[#1A1A1A] focus:outline-none md:text-lg"
            >
              {filteredHotels.map((hotel) => (
                <option key={hotel.slug} value={hotel.slug}>
                  {hotel.name} ({hotel.locationName})
                </option>
              ))}
            </select>
          </label>

          {/* Dates */}
          <div className="grid grid-cols-1 border-b border-[rgba(26,26,26,0.12)] sm:grid-cols-2 lg:col-span-3 lg:border-b-0 lg:border-r">
            <label className="flex min-w-0 flex-col justify-center border-b border-[rgba(26,26,26,0.12)] px-5 py-4 sm:border-b-0 sm:border-r sm:px-4">
              <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                <CalendarDays className="h-3 w-3" /> CHECK-IN
              </span>
              <input
                type="date"
                value={checkIn}
                min={todayIso}
                onChange={(e) => {
                  const nextIn = e.target.value;
                  setCheckIn(nextIn);
                  if (nextIn && checkOut && nextIn > checkOut) {
                    const d = new Date(nextIn + "T00:00:00Z");
                    d.setUTCDate(d.getUTCDate() + 2);
                    setCheckOut(d.toISOString().split("T")[0]);
                  }
                }}
                className="mt-1.5 min-h-[40px] w-full min-w-0 appearance-none bg-transparent text-base font-medium text-[#1A1A1A] focus:outline-none md:text-xs"
              />
            </label>
            <label className="flex min-w-0 flex-col justify-center px-5 py-4 sm:px-4">
              <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                <CalendarDays className="h-3 w-3" /> CHECK-OUT
              </span>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="mt-1.5 min-h-[40px] w-full min-w-0 appearance-none bg-transparent text-base font-medium text-[#1A1A1A] focus:outline-none md:text-xs"
              />
            </label>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="flex items-center justify-center gap-3 bg-[#162A24] px-6 py-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors duration-300 hover:bg-[#C5A47E] hover:text-[#161616] md:col-span-2 lg:col-span-2 lg:py-0"
          >
            <span>CHECK AVAILABILITY</span>
            <span aria-hidden="true" className="text-sm">
              ↗
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
