"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { getHotelsByLocation } from "@/data/hotels";
import {
  buildWhatsAppHref,
  EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_TEL,
} from "@/config/contact";

const NAV_LINKS = [
  { label: "Destinations", href: "/destinations" },
  { label: "Weddings", href: "/weddings" },
  { label: "Corporate", href: "/corporate-events" },
  { label: "Upcoming", href: "/upcoming" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [mobileHotelsExpanded, setMobileHotelsExpanded] = useState(true);
  const [expandedMobileLocSlug, setExpandedMobileLocSlug] = useState<string | null>("jim-corbett");
  const [scrolled, setScrolled] = useState(false);
  const [activeLocationSlug, setActiveLocationSlug] = useState<string>("jim-corbett");
  const [hoveredHotelSlug, setHoveredHotelSlug] = useState<string | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverIntentTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const megaOpen = megaPath === pathname;
  const mobileOpen = mobilePath === pathname;

  const activeLocation = useMemo(
    () =>
      ACTIVE_LOCATIONS.find((l) => l.slug === activeLocationSlug) ??
      ACTIVE_LOCATIONS[1],
    [activeLocationSlug]
  );

  const activeHotels = useMemo(
    () => getHotelsByLocation(activeLocation.slug),
    [activeLocation.slug]
  );

  const hoveredHotel = useMemo(
    () => activeHotels.find((h) => h.slug === hoveredHotelSlug) ?? null,
    [activeHotels, hoveredHotelSlug]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaPath(null);
        setMobilePath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
      if (hoverIntentTimeout.current) clearTimeout(hoverIntentTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    if (!megaOpen) {
      setActiveLocationSlug("jim-corbett");
      setHoveredHotelSlug(null);
    }
    setMegaPath(pathname);
  };

  const scheduleCloseMega = () => {
    if (hoverIntentTimeout.current) clearTimeout(hoverIntentTimeout.current);
    closeTimeout.current = setTimeout(() => setMegaPath(null), 220);
  };

  const selectDestinationImmediate = (slug: string) => {
    if (hoverIntentTimeout.current) clearTimeout(hoverIntentTimeout.current);
    setActiveLocationSlug(slug);
    setHoveredHotelSlug(null);
  };

  const selectDestinationWithIntent = (slug: string) => {
    if (hoverIntentTimeout.current) clearTimeout(hoverIntentTimeout.current);
    hoverIntentTimeout.current = setTimeout(() => {
      setActiveLocationSlug(slug);
      setHoveredHotelSlug(null);
    }, 65);
  };

  return (
    <div ref={navRef} className={`sticky top-0 ${mobileOpen ? "z-[60]" : "z-50"}`}>
      {/* Top Utility Announcement Bar */}
      <div className="border-b border-[rgba(250,248,245,0.1)] bg-[#161616] text-[#FAF8F5]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2 text-[9px] tracking-[0.16em] uppercase sm:px-6 sm:text-[10px] sm:tracking-[0.2em] md:px-10">
          <span className="truncate text-[#FAF8F5]/75">
            <span className="hidden sm:inline">CURATED LUXURY COLLECTION &middot; </span>
            7 DESTINATIONS &middot; 11 STAYS
          </span>
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <a
              href={`tel:${PRIMARY_PHONE_TEL}`}
              className="hidden md:inline-block text-[#FAF8F5]/85 transition-colors hover:text-[#A68966]"
            >
              {PRIMARY_PHONE}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="hidden lg:inline-block lowercase tracking-[0.12em] text-[#FAF8F5]/80 transition-colors hover:text-[#A68966]"
            >
              {EMAIL}
            </a>
            <Link
              href="/booking?offer=seasonal"
              className="whitespace-nowrap text-[#A68966] transition-colors hover:text-[#FAF8F5]"
            >
              FESTIVE OFFERS ↗
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`border-b border-[rgba(26,26,26,0.12)] transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF8F5]/95 shadow-[0_8px_36px_rgba(22,22,22,0.06)] backdrop-blur-md"
            : "bg-[#FAF8F5]/92 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 md:px-10">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 flex-col leading-none focus:outline-none"
          >
            <span className="truncate font-serif text-[17px] font-medium tracking-[0.1em] text-[#1A1A1A] uppercase sm:text-xl sm:tracking-[0.14em] md:text-[22px]">
              CHOICE2STAYHOTELS
            </span>
            <span className="mt-1 truncate text-[8px] tracking-[0.22em] text-[#A68966] uppercase sm:text-[9px] sm:tracking-[0.26em]">
              Curated Indian Sanctuaries
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={() => {
                  if (megaOpen) {
                    setMegaPath(null);
                  } else {
                    setActiveLocationSlug("jim-corbett");
                    setHoveredHotelSlug(null);
                    setMegaPath(pathname);
                  }
                }}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1.5 py-6 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  megaOpen || pathname.startsWith("/destinations")
                    ? "text-[#A68966]"
                    : "text-[#1A1A1A] hover:text-[#A68966]"
                }`}
              >
                Our Hotels
                <span
                  aria-hidden="true"
                  className={`inline-block text-[11px] transition-transform duration-300 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>
            </div>

            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#A68966]"
                      : "text-[#1A1A1A] hover:text-[#A68966]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[1px] bg-[#A68966]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/booking"
              className="hidden sm:inline-flex items-center gap-3 border border-[#1A1A1A] bg-[#161616] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors duration-300 hover:border-[#A68966] hover:bg-[#A68966]"
            >
              BOOK YOUR STAY <span aria-hidden="true">↗</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobilePath((prev) => (prev === pathname ? null : pathname))}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(26,26,26,0.18)] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Interactive Mega Dropdown for Our Hotels */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              className="hidden border-t border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] shadow-[0_24px_60px_rgba(22,22,22,0.12)] lg:block"
            >
              <div
                className="mx-auto max-w-[1360px] px-10 py-8"
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) setMegaPath(null);
                }}
              >
                {/* Compact Top Header Row */}
                <div className="mb-7 flex items-center justify-between border-b border-[rgba(26,26,26,0.1)] pb-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                    OUR COLLECTION &middot; 7 DESTINATIONS, 11 STAYS
                  </span>
                  <div className="flex items-center gap-6 text-[10px] font-medium uppercase tracking-[0.18em]">
                    <Link
                      href="/destinations"
                      className="text-[#1A1A1A] transition-colors hover:text-[#A68966]"
                    >
                      ALL DESTINATIONS ↗
                    </Link>
                    <Link
                      href="/upcoming"
                      className="text-[#A68966] transition-colors hover:text-[#1A1A1A]"
                    >
                      11 UPCOMING STAYS ↗
                    </Link>
                  </div>
                </div>

                {/* 3-Column Interactive Luxury Split Mega-Menu */}
                <div className="grid grid-cols-12 gap-8">
                  {/* Column 1: Destinations List */}
                  <div className="col-span-3 border-r border-black/10 pr-6">
                    <span className="mb-3 block text-[9px] font-medium uppercase tracking-[0.22em] text-[#66605A]">
                      SELECT DESTINATION
                    </span>
                    <ul className="space-y-1">
                      {ACTIVE_LOCATIONS.map((location) => {
                        const count = getHotelsByLocation(location.slug).length;
                        const isActive = activeLocation.slug === location.slug;
                        return (
                          <li key={location.slug}>
                            <button
                              type="button"
                              onMouseEnter={() => selectDestinationWithIntent(location.slug)}
                              onMouseLeave={() => {
                                if (hoverIntentTimeout.current) {
                                  clearTimeout(hoverIntentTimeout.current);
                                }
                              }}
                              onFocus={() => selectDestinationImmediate(location.slug)}
                              onClick={() => selectDestinationImmediate(location.slug)}
                              className={`flex w-full items-center justify-between border-l-2 px-3.5 py-2.5 text-left transition-all duration-200 ${
                                isActive
                                  ? "border-[#A68966] bg-[#F2EDE4]/75 text-[#1A1A1A]"
                                  : "border-transparent text-[#66605A] hover:bg-[#F2EDE4]/35 hover:text-[#1A1A1A]"
                              }`}
                            >
                              <span className="flex items-baseline gap-2.5">
                                <span className="text-[10px] font-medium tracking-[0.16em] text-[#A68966]">
                                  {location.index}.
                                </span>
                                <span
                                  className={`font-serif text-lg ${
                                    isActive ? "font-medium text-[#1A1A1A]" : "font-normal"
                                  }`}
                                >
                                  {location.name}
                                </span>
                              </span>
                              <span className="flex items-center gap-2 text-[11px] tabular-nums">
                                <span className={isActive ? "text-[#1A1A1A]" : "text-[#66605A]/80"}>
                                  {count}
                                </span>
                                {isActive && (
                                  <span aria-hidden="true" className="text-xs text-[#A68966]">
                                    →
                                  </span>
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 2: Properties in Active Location */}
                  <div className="col-span-5 flex flex-col justify-between">
                    <div>
                      <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                        STAYS IN {activeLocation.name.toUpperCase()}
                      </span>

                      <div className="divide-y divide-[rgba(26,26,26,0.1)] border-y border-[rgba(26,26,26,0.1)]">
                        {activeHotels.map((hotel) => {
                          const isHovered = hoveredHotelSlug === hotel.slug;
                          return (
                            <Link
                              key={hotel.slug}
                              href={`/destinations/${activeLocation.slug}/${hotel.slug}`}
                              onMouseEnter={() => setHoveredHotelSlug(hotel.slug)}
                              onFocus={() => setHoveredHotelSlug(hotel.slug)}
                              className={`group flex items-center justify-between gap-4 py-4 px-2 transition-colors ${
                                isHovered ? "bg-[#F2EDE4]/45" : "hover:bg-[#F2EDE4]/35"
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="block font-serif text-[22px] font-normal leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                                  {hotel.name}
                                </span>
                                <span className="mt-1 block truncate text-xs text-[#66605A]">
                                  {hotel.tagline}
                                </span>
                              </div>
                              <span
                                aria-hidden="true"
                                className="shrink-0 text-sm text-[#A68966] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              >
                                ↗
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/destinations/${activeLocation.slug}`}
                        className="inline-flex items-center gap-2 border-b border-[rgba(26,26,26,0.28)] pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                      >
                        Explore {activeLocation.name} Destination Guide ↗
                      </Link>
                    </div>
                  </div>

                  {/* Column 3: Live Visual Preview Card */}
                  <div className="col-span-4">
                    <Link
                      href={
                        hoveredHotel
                          ? `/destinations/${activeLocation.slug}/${hoveredHotel.slug}`
                          : `/destinations/${activeLocation.slug}`
                      }
                      className="group block"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredHotel ? hoveredHotel.slug : activeLocation.slug}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={hoveredHotel ? hoveredHotel.heroImage : activeLocation.heroImage}
                              alt={
                                hoveredHotel
                                  ? `${hoveredHotel.name} in ${activeLocation.name}`
                                  : `${activeLocation.name} luxury destination`
                              }
                              fill
                              sizes="(max-width: 1440px) 30vw, 420px"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </motion.div>
                        </AnimatePresence>
                        <span className="absolute left-3 top-3 border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/95 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                          {hoveredHotel
                            ? `CHOICE2STAY / ${hoveredHotel.index}`
                            : `${activeLocation.index}. ${activeLocation.name.toUpperCase()}`}
                        </span>
                      </div>

                      <div className="mt-3.5">
                        <h4 className="font-serif text-xl font-normal text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                          {hoveredHotel ? hoveredHotel.name : activeLocation.name}
                        </h4>
                        <p className="mt-1 line-clamp-1 text-xs text-[#66605A]">
                          {hoveredHotel ? hoveredHotel.shortHighlight : activeLocation.tagline}
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Luxury Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 h-[100dvh] z-[60] overflow-y-auto bg-[#FAF8F5] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            <div className="sticky top-0 z-10 flex h-16 sm:h-20 items-center justify-between border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 sm:px-6 backdrop-blur-md">
              <Link
                href="/"
                onClick={() => setMobilePath(null)}
                className="flex min-w-0 flex-col leading-none"
              >
                <span className="truncate font-serif text-[17px] font-medium tracking-[0.1em] text-[#1A1A1A] uppercase sm:text-xl sm:tracking-[0.14em]">
                  CHOICE2STAYHOTELS
                </span>
                <span className="mt-1 truncate text-[8px] tracking-[0.22em] text-[#A68966] uppercase sm:text-[9px]">
                  Curated Indian Sanctuaries
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobilePath(null)}
                aria-label="Close mobile menu"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(26,26,26,0.18)] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              className="mx-auto max-w-xl space-y-6 px-5 sm:px-6 py-6 pb-16"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMobilePath(null);
              }}
            >
              <div>
                <button
                  type="button"
                  onClick={() => setMobileHotelsExpanded((p) => !p)}
                  aria-expanded={mobileHotelsExpanded}
                  className="flex min-h-[48px] w-full items-center justify-between border-b border-[rgba(26,26,26,0.12)] py-3 text-left font-serif text-2xl text-[#1A1A1A]"
                >
                  <span>Our Hotels &amp; Locations</span>
                  <span className="flex h-8 w-8 items-center justify-center text-base text-[#A68966]">
                    {mobileHotelsExpanded ? "−" : "+"}
                  </span>
                </button>
                {mobileHotelsExpanded && (
                  <div className="mt-2 divide-y divide-[rgba(26,26,26,0.1)] border-b border-[rgba(26,26,26,0.1)]">
                    {ACTIVE_LOCATIONS.map((location) => {
                      const locHotels = getHotelsByLocation(location.slug);
                      const isLocOpen = expandedMobileLocSlug === location.slug;
                      return (
                        <div key={location.slug}>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileLocSlug(isLocOpen ? null : location.slug)
                            }
                            aria-expanded={isLocOpen}
                            className="flex min-h-[48px] w-full items-center justify-between py-3 text-left"
                          >
                            <span className="flex items-baseline gap-2.5">
                              <span className="text-[10px] font-medium tracking-[0.16em] text-[#A68966]">
                                {location.index}.
                              </span>
                              <span className="font-serif text-xl text-[#1A1A1A]">
                                {location.name}
                              </span>
                            </span>
                            <span className="flex items-center gap-2.5">
                              <span className="text-[11px] text-[#66605A]">
                                {locHotels.length}
                              </span>
                              <span className="text-sm text-[#A68966]">
                                {isLocOpen ? "−" : "+"}
                              </span>
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isLocOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="mb-3 ml-5 space-y-1 border-l border-[#A68966]/45 pl-4">
                                  {locHotels.map((hotel) => (
                                    <Link
                                      key={hotel.slug}
                                      href={`/destinations/${location.slug}/${hotel.slug}`}
                                      className="flex min-h-[44px] items-center justify-between py-1.5 text-sm text-[#1A1A1A] hover:text-[#A68966]"
                                    >
                                      <span>{hotel.name}</span>
                                      <span className="text-xs text-[#A68966]">↗</span>
                                    </Link>
                                  ))}
                                  <Link
                                    href={`/destinations/${location.slug}`}
                                    className="flex min-h-[44px] items-center gap-1.5 pt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A68966]"
                                  >
                                    Explore {location.name} Guide ↗
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-1 pt-2">
                <Link
                  href="/about"
                  className="flex min-h-[48px] items-center border-b border-[rgba(26,26,26,0.08)] py-3 font-serif text-2xl text-[#1A1A1A]"
                >
                  Our Story
                </Link>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[48px] items-center border-b border-[rgba(26,26,26,0.08)] py-3 font-serif text-2xl text-[#1A1A1A]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-3 pt-4">
                <div className="border-t border-[rgba(26,26,26,0.12)] pt-4 space-y-2 text-xs text-[#66605A]">
                  <a
                    href={`tel:${PRIMARY_PHONE_TEL}`}
                    className="block font-medium text-[#1A1A1A] hover:text-[#A68966]"
                  >
                    Call {PRIMARY_PHONE} ↗
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="block break-all text-[#66605A] hover:text-[#A68966]"
                  >
                    {EMAIL}
                  </a>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[10px] font-medium uppercase tracking-[0.16em] text-[#A68966] hover:text-[#1A1A1A]"
                  >
                    WhatsApp Concierge ↗
                  </a>
                </div>
                <Link
                  href="/booking"
                  className="flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#162A24] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  BOOK YOUR STAY ↗
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
