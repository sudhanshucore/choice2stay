import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Train } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { LightboxGallery } from "@/components/LightboxGallery";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { destinationPath, hotelPath, SITE_ORIGIN } from "@/config/site";
import { ACTIVE_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { getHotelsByLocation } from "@/data/hotels";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

interface LocationPageProps {
  params: Promise<{ location: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return ACTIVE_LOCATIONS.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { location } = await params;
  const loc = getLocationBySlug(location);
  if (!loc) notFound();

  return pageMetadata({
    path: destinationPath(loc.slug),
    title: `Luxury Hotels & Resorts in ${loc.name}`,
    description: `${loc.tagline} Explore stays and travel experiences in ${loc.name}, ${loc.region}.`,
    image: {
      url: loc.heroImage,
      alt: `${loc.name}, ${loc.region} — Choice2stayhotels`,
    },
    keywords: [
      `hotels in ${loc.name}`,
      `resorts in ${loc.name}`,
      `luxury stays ${loc.name}`,
      loc.region,
      "Choice2stayhotels",
    ],
  });
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { location } = await params;
  const loc = getLocationBySlug(location);
  if (!loc) notFound();

  const hotels = getHotelsByLocation(loc.slug);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: loc.name, href: destinationPath(loc.slug) },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { ...breadcrumbJsonLd(breadcrumbs), "@context": undefined },
            { ...faqJsonLd(loc.faqs), "@context": undefined },
            {
              "@type": "ItemList",
              name: `Luxury Hotels & Resorts in ${loc.name}`,
              numberOfItems: hotels.length,
              itemListElement: hotels.map((h, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: h.name,
                url: new URL(hotelPath(h.locationSlug, h.slug), SITE_ORIGIN).href,
              })),
            },
          ],
        }}
      />
      <PageHero
        eyebrow={loc.eyebrow}
        title={loc.headline}
        titleAccent={loc.headlineAccent}
        subtitle={loc.intro}
        image={loc.heroImage}
        imageAlt={`${loc.name} luxury hospitality destination`}
        breadcrumbs={breadcrumbs}
        ctaLabel={`BOOK IN ${loc.name.toUpperCase()}`}
        ctaHref={`/booking?location=${loc.slug}`}
      />

      {/* Editorial Intro + Best Time + Transit + Highlights */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="group relative aspect-[4/4.6] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                <Image
                  src={loc.editorialImage}
                  alt={`Landscape & setting of ${loc.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-5 left-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                  {loc.name.toUpperCase()} / {loc.index}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                DESTINATION EDITORIAL &middot; {loc.region}
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl">
                The spirit of <em className="italic text-[#A68966]">{loc.name}.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#66605A] md:text-base">
                {loc.editorialNarrative}
              </p>

              {/* Best Time & Transit Info */}
              <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[rgba(26,26,26,0.12)] py-6 sm:grid-cols-2">
                <div className="flex gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A68966]" />
                  <div>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                      BEST TIME TO VISIT
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#1A1A1A]">
                      {loc.bestTimeToVisit}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#A68966]" />
                  <div>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                      TRANSIT &amp; ACCESS
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#1A1A1A]">
                      {loc.nearestTransit}
                    </p>
                  </div>
                </div>
              </div>

              {/* Destination Key Highlights */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {loc.highlights.map((hl) => (
                  <div key={hl.title} className="border-l border-[#A68966] pl-4">
                    <span className="text-base text-[#A68966]" aria-hidden="true">
                      {hl.glyph}
                    </span>
                    <h3 className="mt-2 font-serif text-xl text-[#1A1A1A]">
                      {hl.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#66605A]">
                      {hl.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Numbered Showcase of All Hotels in this Location */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              OUR SANCTUARIES IN {loc.name.toUpperCase()}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-[#1A1A1A] md:text-5xl">
              {hotels.length === 1 ? "A singular stay in" : `${hotels.length} distinct retreats in`}{" "}
              <em className="italic text-[#A68966]">{loc.name}.</em>
            </h2>
          </Reveal>

          <div className="mt-12 space-y-12">
            {hotels.map((hotel, idx) => (
              <Reveal
                key={hotel.slug}
                delay={idx * 0.06}
                className="grid grid-cols-1 overflow-hidden border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] lg:grid-cols-12"
              >
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#161616] lg:col-span-5 lg:aspect-auto">
                  <Image
                    src={hotel.heroImage}
                    alt={`${hotel.name} in ${loc.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                    {String(idx + 1).padStart(2, "0")}. PROPERTY
                  </span>
                </div>

                <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(26,26,26,0.1)] pb-4">
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                        {hotel.locationName.toUpperCase()} &middot; {hotel.rooms.length} ROOM CATEGORIES
                      </span>
                      <span className="text-xs font-medium text-[#1A1A1A]">
                        Starting {hotel.startingTariff}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-3xl font-normal text-[#1A1A1A] md:text-4xl">
                      <Link
                        href={`/destinations/${loc.slug}/${hotel.slug}`}
                        className="transition-colors hover:text-[#A68966]"
                      >
                        {hotel.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#66605A]">
                      {hotel.tagline}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[rgba(26,26,26,0.08)] pt-5 sm:grid-cols-4">
                      {hotel.amenityGlyphs.map((item) => (
                        <div key={item.label}>
                          <span className="block text-sm text-[#A68966]" aria-hidden="true">
                            {item.glyph}
                          </span>
                          <span className="mt-1 block text-xs font-medium text-[#1A1A1A]">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
                    <Link
                      href={`/destinations/${loc.slug}/${hotel.slug}`}
                      className="inline-flex items-center gap-3 bg-[#161616] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                    >
                      EXPLORE PROPERTY ↗
                    </Link>
                    <Link
                      href={`/booking?location=${loc.slug}&hotel=${hotel.slug}`}
                      className="inline-flex items-center gap-2 border border-[rgba(26,26,26,0.22)] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                    >
                      BOOK STAY ↗
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Experiences */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              SIGNATURE MOMENTS
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Experiences in <em className="italic text-[#A68966]">{loc.name}.</em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {loc.experiences.map((exp) => (
              <div
                key={exp.index}
                className="group border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EDE4]">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-medium tracking-[0.18em] text-[#A68966]">
                    {exp.index}. &nbsp; {exp.subtitle.toUpperCase()}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[#1A1A1A]">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#66605A]">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Photo Journal */}
      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="mb-10">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              PHOTO JOURNAL &middot; {loc.name.toUpperCase()}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#1A1A1A] md:text-4xl">
              Visual notes from <em className="italic text-[#A68966]">{loc.name}.</em>
            </h2>
          </div>
          <LightboxGallery photos={loc.gallery} columns="grid" />
        </div>
      </section>

      {/* Quick Enquiry Strip */}
      <section className="border-y border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-14">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              PLANNING A STAY OR CELEBRATION IN {loc.name.toUpperCase()}?
            </span>
            <h3 className="mt-2 font-serif text-3xl font-normal text-[#1A1A1A]">
              Speak directly with our {loc.name} reservations specialist.
            </h3>
          </div>
          <Link
            href={`/booking?location=${loc.slug}`}
            className="inline-flex shrink-0 items-center gap-3 bg-[#161616] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
          >
            CHECK AVAILABILITY IN {loc.name.toUpperCase()} ↗
          </Link>
        </div>
      </section>

      <FaqAccordion
        items={loc.faqs}
        eyebrow={`BEFORE YOU ARRIVE · ${loc.name.toUpperCase()}`}
        heading="Good to know in"
        headingAccent={`${loc.name}.`}
      />
    </>
  );
}
