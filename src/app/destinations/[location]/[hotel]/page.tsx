import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone, Utensils, Sparkles } from "lucide-react";
import {
  buildWhatsAppHref,
  SECONDARY_PHONE,
  SECONDARY_PHONE_TEL,
} from "@/config/contact";
import { PageHero } from "@/components/PageHero";
import { LightboxGallery } from "@/components/LightboxGallery";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { destinationPath, hotelPath, SITE_ORIGIN } from "@/config/site";
import { HOTELS, getHotelBySlug, getHotelsByLocation } from "@/data/hotels";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

interface HotelPageProps {
  params: Promise<{ location: string; hotel: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return HOTELS.map((hotel) => ({
    location: hotel.locationSlug,
    hotel: hotel.slug,
  }));
}

export async function generateMetadata({
  params,
}: HotelPageProps): Promise<Metadata> {
  const { location, hotel } = await params;
  const property = getHotelBySlug(location, hotel);
  if (!property) notFound();

  return pageMetadata({
    path: hotelPath(property.locationSlug, property.slug),
    title: `${property.name}, ${property.locationName}`,
    description: `${property.tagline} Explore rooms, dining and event spaces at ${property.name}.`,
    image: {
      url: property.heroImage,
      alt: `${property.name} in ${property.locationName}`,
    },
    keywords: [
      property.name,
      `${property.name} ${property.locationName}`,
      `luxury hotel in ${property.locationName}`,
      `resort in ${property.locationName}`,
      "Choice2stayhotels",
    ],
  });
}

export default async function HotelDetailPage({ params }: HotelPageProps) {
  const { location, hotel } = await params;
  const property = getHotelBySlug(location, hotel);
  if (!property) notFound();

  const path = hotelPath(property.locationSlug, property.slug);
  const url = new URL(path, SITE_ORIGIN).href;
  const siblingHotels = getHotelsByLocation(location).filter(
    (h) => h.slug !== property.slug
  );
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: property.locationName, href: destinationPath(property.locationSlug) },
    { label: property.name, href: path },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Hotel",
              "@id": `${url}#hotel`,
              name: property.name,
              url,
              description: property.tagline,
              image: [
                new URL(property.heroImage, SITE_ORIGIN).href,
                new URL(property.storyImage, SITE_ORIGIN).href,
              ],
              priceRange: property.startingTariff,
              checkinTime: property.checkIn,
              checkoutTime: property.checkOut,
              address: {
                "@type": "PostalAddress",
                streetAddress: property.address,
                addressLocality: property.locationName,
                addressCountry: "IN",
              },
              telephone: property.phone,
              email: property.email,
              amenityFeature: property.amenitiesList.map((amenity) => ({
                "@type": "LocationFeatureSpecification",
                name: amenity,
                value: true,
              })),
            },
            { ...breadcrumbJsonLd(breadcrumbs), "@context": undefined },
            { ...faqJsonLd(property.faqs), "@context": undefined },
          ],
        }}
      />
      <PageHero
        eyebrow={`CHOICE2STAYHOTELS · ${property.locationName.toUpperCase()}`}
        title={property.name}
        subtitle={property.tagline}
        image={property.heroImage}
        imageAlt={`${property.name} in ${property.locationName}`}
        breadcrumbs={breadcrumbs}
        ctaLabel="RESERVE YOUR STAY"
        ctaHref={`/booking?location=${property.locationSlug}&hotel=${property.slug}`}
      />

      {/* Property Story + Sticky Booking / Enquiry Card */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Main Narrative & Amenities */}
            <div className="space-y-14 lg:col-span-8">
              <Reveal>
                <div className="group relative aspect-[16/10] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                  <Image
                    src={property.storyImage}
                    alt={`${property.name} architecture and ambiance`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute bottom-5 left-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                    CHOICE2STAY / {property.index}
                  </span>
                </div>

                <div className="mt-10">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                    THE SANCTUARY STORY
                  </span>
                  <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl">
                    {property.storyHeadline}{" "}
                    <em className="italic text-[#A68966]">
                      {property.storyHeadlineAccent}
                    </em>
                  </h2>
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.85] text-[#66605A]">
                    {property.storyParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Key Amenities with Minimal Glyphs */}
              <Reveal className="border-t border-[rgba(26,26,26,0.12)] pt-12">
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  CURATED COMFORTS
                </span>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#1A1A1A]">
                  Amenities &amp; sanctuary <em className="italic text-[#A68966]">highlights.</em>
                </h3>

                <div className="mt-8 grid grid-cols-1 border-l border-t border-[rgba(26,26,26,0.12)] sm:grid-cols-2">
                  {property.amenityGlyphs.map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-r border-[rgba(26,26,26,0.12)] p-6"
                    >
                      <span className="text-lg text-[#A68966]" aria-hidden="true">
                        {item.glyph}
                      </span>
                      <h4 className="mt-3 font-serif text-2xl text-[#1A1A1A]">
                        {item.label}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#66605A]">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <ul className="mt-8 grid grid-cols-1 gap-3 text-sm text-[#66605A] sm:grid-cols-2">
                  {property.amenitiesList.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-1 text-[10px] text-[#A68966]" aria-hidden="true">
                        ✦
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Right Sticky Booking / Enquiry Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-[rgba(26,26,26,0.16)] bg-[#F2EDE4] p-7 md:p-8">
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  RESERVATIONS DESK
                </span>
                <h3 className="mt-2 font-serif text-3xl font-normal text-[#1A1A1A]">
                  Plan your stay at{" "}
                  <em className="italic text-[#A68966]">{property.name}.</em>
                </h3>

                <div className="mt-6 border-y border-[rgba(26,26,26,0.14)] py-5">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#66605A]">
                    INDICATIVE TARIFF
                  </span>
                  <p className="mt-1 font-serif text-2xl text-[#1A1A1A]">
                    From {property.startingTariff}
                  </p>
                </div>

                <div className="mt-6 space-y-4 text-xs text-[#66605A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68966]" />
                    <span>{property.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#A68966]" />
                    <span>
                      Check-in {property.checkIn} &middot; Check-out {property.checkOut}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#A68966]" />
                    <div className="flex flex-wrap items-center gap-x-2">
                      <a
                        href={`tel:${property.phone.replace(/\s+/g, "")}`}
                        className="text-[#1A1A1A] hover:text-[#A68966]"
                      >
                        {property.phone}
                      </a>
                      <span>/</span>
                      <a
                        href={`tel:${SECONDARY_PHONE_TEL}`}
                        className="text-[#1A1A1A] hover:text-[#A68966]"
                      >
                        {SECONDARY_PHONE}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#A68966]" />
                    <a
                      href={`mailto:${property.email}`}
                      className="break-all text-[#1A1A1A] hover:text-[#A68966]"
                    >
                      {property.email}
                    </a>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                    href={`/booking?location=${property.locationSlug}&hotel=${property.slug}`}
                    className="flex w-full items-center justify-center gap-3 bg-[#161616] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                  >
                    BOOK THIS PROPERTY ↗
                  </Link>
                  <a
                    href={buildWhatsAppHref(
                      `Hello Choice2stayhotels, I would like to enquire about ${property.name} (${property.locationName}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-[#A68966] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:bg-[#A68966] hover:text-[#161616]"
                  >
                    WHATSAPP PROPERTY DESK ↗
                  </a>
                  <Link
                    href="/weddings"
                    className="flex w-full items-center justify-center gap-2 border border-[rgba(26,26,26,0.22)] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                  >
                    ENQUIRE FOR WEDDINGS / GROUPS ↗
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3 Numbered Room Categories */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              STAY A LITTLE LONGER
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-[#1A1A1A] md:text-5xl">
              Accommodations at{" "}
              <em className="italic text-[#A68966]">{property.name}.</em>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {property.rooms.map((room, idx) => (
              <Reveal
                key={room.id}
                delay={idx * 0.08}
                className="group flex flex-col justify-between border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#161616]">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                      {room.index}. SUITE
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                        {room.size} &middot; {room.occupancy}
                      </span>
                      <span className="text-xs font-medium text-[#1A1A1A]">
                        {room.startingRate}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-normal text-[#1A1A1A]">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#66605A]">
                      {room.bedding} &middot; {room.view}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#66605A]">
                      {room.description}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-[rgba(26,26,26,0.1)] pt-4 text-xs text-[#66605A]">
                      {room.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span className="text-[#A68966]" aria-hidden="true">
                            ✧
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[rgba(26,26,26,0.12)] p-6 pt-4">
                  <Link
                    href={`/booking?location=${property.locationSlug}&hotel=${property.slug}&room=${encodeURIComponent(room.name)}`}
                    className="flex w-full items-center justify-center gap-2 bg-[#161616] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                  >
                    BOOK THIS ROOM ↗
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dining & Celebrations / Events Cards */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#161616] py-20 text-[#FAF8F5] lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Dining */}
            <Reveal className="border border-[rgba(250,248,245,0.15)] p-8 md:p-10">
              <div className="flex items-center gap-3 text-[#A68966]">
                <Utensils className="h-4 w-4" />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
                  CULINARY TABLE
                </span>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-normal text-[#FAF8F5]">
                {property.dining.venueName}
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#A68966]">
                {property.dining.cuisine}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/75">
                {property.dining.atmosphere}
              </p>
              <p className="mt-4 border-l-2 border-[#A68966] pl-4 text-sm italic text-[#FAF8F5]/85">
                {property.dining.signatureNote}
              </p>
              <p className="mt-5 text-xs tracking-[0.14em] text-[#FAF8F5]/55 uppercase">
                Dining Hours: {property.dining.timings}
              </p>
            </Reveal>

            {/* Weddings & Events */}
            <Reveal delay={0.1} className="border border-[rgba(250,248,245,0.15)] p-8 md:p-10">
              <div className="flex items-center gap-3 text-[#A68966]">
                <Sparkles className="h-4 w-4" />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
                  WEDDINGS &amp; CORPORATE EVENTS
                </span>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-normal text-[#FAF8F5]">
                Gatherings &amp; Celebrations
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#A68966]">
                {property.events.maxCapacity}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/75">
                {property.events.lawnAndHallSummary}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/weddings"
                  className="inline-flex items-center gap-2 bg-[#A68966] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#161616] transition-colors hover:bg-[#FAF8F5]"
                >
                  WEDDING ENQUIRY ↗
                </Link>
                <Link
                  href="/corporate-events"
                  className="inline-flex items-center gap-2 border border-[#FAF8F5]/30 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                >
                  CORPORATE OFFSITES ↗
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="mb-10">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              PROPERTY GALLERY
            </span>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#1A1A1A] md:text-4xl">
              Inside <em className="italic text-[#A68966]">{property.name}.</em>
            </h2>
          </div>
          <LightboxGallery photos={property.gallery} columns="grid" />
        </div>
      </section>

      {/* Sibling Properties in same destination (if any) */}
      {siblingHotels.length > 0 && (
        <section className="border-t border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-16">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              MORE IN {property.locationName.toUpperCase()}
            </span>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {siblingHotels.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/destinations/${sib.locationSlug}/${sib.slug}`}
                  className="group flex items-center justify-between border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-6 transition-colors hover:border-[#A68966]"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A68966]">
                      {sib.locationName}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl text-[#1A1A1A] group-hover:text-[#A68966]">
                      {sib.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#66605A]">{sib.shortHighlight}</p>
                  </div>
                  <span className="text-xs font-medium tracking-[0.16em] text-[#A68966]">
                    VIEW ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqAccordion
        items={property.faqs}
        eyebrow={`GOOD TO KNOW · ${property.name.toUpperCase()}`}
        heading="Questions about"
        headingAccent={`${property.name}.`}
      />
    </>
  );
}
