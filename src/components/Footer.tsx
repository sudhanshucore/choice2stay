import Link from "next/link";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { RESERVATIONS_DESK } from "@/data/hotels";
import {
  buildWhatsAppHref,
  EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_TEL,
  SECONDARY_PHONE,
  SECONDARY_PHONE_TEL,
} from "@/config/contact";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(250,248,245,0.12)] bg-[#161616] text-[#FAF8F5]">
      {/* Editorial Closing Statement Strip */}
      <div className="border-b border-[rgba(250,248,245,0.12)]">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 px-6 py-16 md:px-10 lg:flex-row lg:items-end lg:px-14 lg:py-20">
          <div>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              YOUR NEXT CHAPTER
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#FAF8F5] md:text-5xl lg:text-6xl">
              Come for the landscape.{" "}
              <em className="italic text-[#A68966]">Stay for the stillness.</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/70">
              Seven active destinations, eleven sanctuaries, and seamless hospitality curated by Choice2stayhotels.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex shrink-0 items-center gap-4 border border-[#A68966] bg-[#A68966] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#161616] transition-colors duration-300 hover:bg-[#FAF8F5] hover:border-[#FAF8F5]"
          >
            PLAN YOUR STAY <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-serif text-2xl tracking-[0.14em] text-[#FAF8F5] uppercase">
                CHOICE2STAYHOTELS
              </span>
              <span className="mt-1 block text-[10px] tracking-[0.24em] text-[#A68966] uppercase">
                Luxury Hotels &amp; Resort Collection
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF8F5]/70">
              Contemporary architecture, warm regional kitchens, and tranquil estates crafted for restorative holidays, milestone weddings, and executive retreats across India.
            </p>
            <div className="border-t border-[rgba(250,248,245,0.1)] pt-5">
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
                CENTRAL RESERVATIONS OFFICE
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF8F5]/75">
                {RESERVATIONS_DESK.officeAddress}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              EXPLORE
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FAF8F5]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#FAF8F5]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="transition-colors hover:text-[#FAF8F5]">
                  All Destinations
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="transition-colors hover:text-[#FAF8F5]">
                  Destination Weddings
                </Link>
              </li>
              <li>
                <Link href="/corporate-events" className="transition-colors hover:text-[#FAF8F5]">
                  Corporate Retreats
                </Link>
              </li>
              <li>
                <Link href="/upcoming" className="transition-colors hover:text-[#FAF8F5]">
                  Upcoming Locations (11)
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-[#FAF8F5]">
                  Photo Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Active Locations */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              ACTIVE LOCATIONS
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
              {ACTIVE_LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/destinations/${loc.slug}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#A68966]"
                  >
                    <span className="text-[10px] tracking-[0.16em] text-[#A68966]">
                      {loc.index}.
                    </span>
                    <span>{loc.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reservations & Sales Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              RESERVATIONS &amp; CONCIERGE
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F5]/80">
              <div>
                <span className="block text-[10px] tracking-[0.18em] text-[#FAF8F5]/50 uppercase">
                  Direct Reservations
                </span>
                <a
                  href={`tel:${PRIMARY_PHONE_TEL}`}
                  className="mt-0.5 block transition-colors hover:text-[#A68966]"
                >
                  {PRIMARY_PHONE}
                </a>
                <a
                  href={`tel:${SECONDARY_PHONE_TEL}`}
                  className="mt-1 block transition-colors hover:text-[#A68966]"
                >
                  {SECONDARY_PHONE}
                </a>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.18em] text-[#FAF8F5]/50 uppercase">
                  Official Concierge Email
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-0.5 block break-all text-xs text-[#FAF8F5]/75 transition-colors hover:text-[#A68966]"
                >
                  {EMAIL}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-[#A68966] pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A68966] transition-colors hover:text-[#FAF8F5] hover:border-[#FAF8F5]"
                >
                  SEND AN ENQUIRY ↗
                </Link>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#FAF8F5]/30 pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5]/80 transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                >
                  WHATSAPP ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[rgba(250,248,245,0.12)] pt-8 text-xs text-[#FAF8F5]/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Choice2stayhotels. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 text-[11px] tracking-[0.14em] uppercase">
            <Link href="/booking" className="hover:text-[#FAF8F5]">
              Reservations
            </Link>
            <Link href="/upcoming" className="hover:text-[#FAF8F5]">
              Expansion Pipeline
            </Link>
            <Link href="/contact" className="hover:text-[#FAF8F5]">
              Concierge Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
