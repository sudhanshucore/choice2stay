import Image from "next/image";
import Link from "next/link";
import {
  buildWhatsAppHref,
  EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_TEL,
  SECONDARY_PHONE,
  SECONDARY_PHONE_TEL,
} from "@/config/contact";
import { PageHero } from "@/components/PageHero";
import { BookingInquiryForm } from "@/components/BookingInquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { HOTELS } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Weddings", href: "/weddings" },
];

export const metadata = pageMetadata({
  path: "/weddings",
  title: "Destination Wedding Venues in India",
  description:
    "Explore destination wedding venues in Udaipur, Jaipur, Jim Corbett and Rishikesh, from palace courtyards and orchard lawns to riverside settings.",
  image: {
    url: MEDIA.weddingBanquet,
    alt: "Destination wedding venue and celebration lawns at Choice2stayhotels",
  },
});

const WEDDING_SHOWCASE_SLUGS = [
  "bhairavgarh-palace-resort",
  "rajasthali-resort-and-spa",
  "trinantara-resort-and-spa",
  "the-hridayesh-wilderness-resort",
  "nimantran-hotels-and-suites",
  "moha-resort",
];

export default function WeddingsPage() {
  const weddingVenues = HOTELS.filter((h) =>
    WEDDING_SHOWCASE_SLUGS.includes(h.slug)
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="CELEBRATIONS · DESTINATION WEDDINGS"
        title="Forever begins in"
        titleAccent="extraordinary places."
        subtitle="From sandstone Aravalli palaces in Udaipur and Kukas - Jaipur to emerald sal-forest lawns in Jim Corbett — curated estates orchestrated for timeless vows."
        image={MEDIA.weddingBanquet}
        imageAlt="Destination wedding venue and celebration lawns at Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      {/* Signature Wedding Venues Grid */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="mb-14 max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              SIGNATURE VENUES
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Estates crafted for <em className="italic text-[#A68966]">celebration.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {weddingVenues.map((venue, idx) => (
              <Reveal
                key={venue.slug}
                delay={idx * 0.05}
                className="group flex flex-col justify-between border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EDE4]">
                    <Image
                      src={venue.heroImage}
                      alt={`${venue.name} wedding venue`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A]">
                      {venue.locationName}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
                      {venue.events.maxCapacity}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-[#1A1A1A]">
                      {venue.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#66605A]">
                      {venue.events.lawnAndHallSummary}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[rgba(26,26,26,0.12)] px-6 py-4">
                  <Link
                    href={`/destinations/${venue.locationSlug}/${venue.slug}`}
                    className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:text-[#A68966]"
                  >
                    VIEW VENUE DETAILS ↗
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Inquiry Form */}
      <section className="bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              WEDDING CONCIERGE
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Begin planning <em className="italic text-[#A68966]">your celebration.</em>
            </h2>
          </div>
          <BookingInquiryForm mode="wedding" />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#66605A]">
            <span>Direct Celebrations Desk:</span>
            <a href={`tel:${PRIMARY_PHONE_TEL}`} className="text-[#1A1A1A] hover:text-[#A68966]">
              {PRIMARY_PHONE}
            </a>
            <a href={`tel:${SECONDARY_PHONE_TEL}`} className="text-[#1A1A1A] hover:text-[#A68966]">
              {SECONDARY_PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#A68966]">
              {EMAIL}
            </a>
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#A68966] underline underline-offset-4 hover:text-[#1A1A1A]"
            >
              WhatsApp Concierge ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
