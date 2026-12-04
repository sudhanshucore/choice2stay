import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { UpcomingSection } from "@/components/UpcomingSection";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { destinationPath, SITE_ORIGIN } from "@/config/site";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { getHotelsByLocation } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
];

export const metadata = pageMetadata({
  path: "/destinations",
  title: "Hotel & Resort Destinations Across India",
  description:
    "Explore Choice2stayhotels properties in Noida, Jim Corbett, Rishikesh, Kasauli, Kasol, Udaipur and Kukas near Jaipur. Compare destinations and stays.",
  image: {
    url: MEDIA.horizonRoadJourney,
    alt: "Curated Indian luxury destinations across Choice2stayhotels",
  },
});

export default function DestinationsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { ...breadcrumbJsonLd(breadcrumbs), "@context": undefined },
            {
              "@type": "ItemList",
              name: "Choice2stayhotels Active Destinations in India",
              numberOfItems: ACTIVE_LOCATIONS.length,
              itemListElement: ACTIVE_LOCATIONS.map((loc, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: loc.name,
                url: new URL(destinationPath(loc.slug), SITE_ORIGIN).href,
              })),
            },
          ],
        }}
      />
      <PageHero
        eyebrow="CURATED PORTFOLIO · 07 DESTINATIONS"
        title="Destinations shaped by"
        titleAccent="landscape & craft."
        subtitle="From Himalayan valleys and sacred riverfronts to Mewari hilltop palaces and vibrant NCR executive enclaves — discover where Choice2stayhotels welcomes guests today."
        image={MEDIA.horizonRoadJourney}
        imageAlt="Curated Indian luxury destinations across Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] space-y-20 px-6 md:px-10 lg:px-14">
          {ACTIVE_LOCATIONS.map((loc, idx) => {
            const locHotels = getHotelsByLocation(loc.slug);
            const isEven = idx % 2 === 1;

            return (
              <Reveal
                key={loc.slug}
                className="grid grid-cols-1 items-center gap-10 border-b border-[rgba(26,26,26,0.12)] pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : ""}`}>
                  <Link
                    href={`/destinations/${loc.slug}`}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]"
                  >
                    <Image
                      src={loc.heroImage}
                      alt={`${loc.name} sanctuary destination`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                      CHOICE2STAY / {loc.index}
                    </span>
                  </Link>
                </div>

                <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : ""}`}>
                  <div className="flex items-center justify-between border-b border-[rgba(26,26,26,0.12)] pb-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                      {loc.index}. &nbsp; {loc.region}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#66605A]">
                      {locHotels.length}{" "}
                      {locHotels.length === 1 ? "Property" : "Properties"}
                    </span>
                  </div>

                  <h2 className="mt-5 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
                    <Link
                      href={`/destinations/${loc.slug}`}
                      className="transition-colors hover:text-[#A68966]"
                    >
                      {loc.name}
                    </Link>
                  </h2>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#66605A]">
                    {loc.intro}
                  </p>

                  {/* Nested Hotels List */}
                  <div className="mt-6 space-y-2.5 border-t border-[rgba(26,26,26,0.1)] pt-5">
                    <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
                      PROPERTIES IN {loc.name.toUpperCase()}
                    </span>
                    {locHotels.map((hotel) => (
                      <Link
                        key={hotel.slug}
                        href={`/destinations/${loc.slug}/${hotel.slug}`}
                        className="group flex items-center justify-between border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]/50 px-4 py-3 transition-colors hover:border-[#A68966] hover:bg-[#FAF8F5]"
                      >
                        <div>
                          <span className="font-serif text-lg text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                            {hotel.name}
                          </span>
                          <span className="block text-xs text-[#66605A]">
                            From {hotel.startingTariff} &middot; {hotel.rooms.length} Room Categories
                          </span>
                        </div>
                        <span className="text-xs font-medium tracking-[0.16em] text-[#A68966]">
                          EXPLORE ↗
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                      href={`/destinations/${loc.slug}`}
                      className="inline-flex items-center gap-3 bg-[#161616] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                    >
                      EXPLORE {loc.name.toUpperCase()} ↗
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <UpcomingSection />
    </>
  );
}
