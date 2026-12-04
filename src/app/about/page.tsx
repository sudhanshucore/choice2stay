import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ACTIVE_LOCATIONS, UPCOMING_DESTINATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
];

export const metadata = pageMetadata({
  path: "/about",
  title: "Our Story & Hotel Collection",
  description:
    "Meet Choice2stayhotels and explore the story behind its collection of 11 Indian hotels and resorts, from forest lodges to heritage palaces.",
  image: {
    url: MEDIA.marbleLobbyLounge,
    alt: "Architectural interior at Choice2stayhotels",
  },
});

const PHILOSOPHY_PRINCIPLES = [
  {
    index: "01",
    glyph: "✧",
    title: "Sense of Place",
    body: "Whether built with Kath-Kuni deodar timber in Kasol, Jodhpur-inspired sandstone arches in Udaipur, or quiet marble lobbies in Noida, every Choice2stayhotels address mirrors its geography.",
  },
  {
    index: "02",
    glyph: "◈",
    title: "Unhurried Pacing",
    body: "We design courtyards, veranda sit-outs, private plunge decks, and garden lawns so days expand naturally rather than following rushed itineraries.",
  },
  {
    index: "03",
    glyph: "☼",
    title: "Regional Kitchens",
    body: "From Trinantara Cloves in Jim Corbett to heirloom Mewari thalis and Garhwali mountain kitchens, every table celebrates fresh regional provenance.",
  },
  {
    index: "04",
    glyph: "✦",
    title: "Meaningful Gatherings",
    body: "Every estate balances restful privacy for individual guests with grand orchards, courtyards, and banquet halls for memorable weddings and executive retreats.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="OUR PHILOSOPHY · CHOICE2STAYHOTELS"
        title="Hospitality shaped by"
        titleAccent="warmth & stillness."
        subtitle="Born from a love for India's diverse landscapes, Choice2stayhotels gathers distinct wilderness resorts, palace stays, alpine retreats, and urban sanctuaries under one thoughtful standard."
        image={MEDIA.marbleLobbyLounge}
        imageAlt="Architectural interior at Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      {/* Footprint Metrics Band */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-8 px-6 md:grid-cols-4 md:px-10 lg:px-14">
          <div className="border-l border-[#A68966] pl-5">
            <span className="font-serif text-4xl text-[#1A1A1A] md:text-5xl">
              {String(ACTIVE_LOCATIONS.length).padStart(2, "0")}
            </span>
            <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              Active Indian Destinations
            </span>
          </div>
          <div className="border-l border-[#A68966] pl-5">
            <span className="font-serif text-4xl text-[#1A1A1A] md:text-5xl">
              {HOTELS.length}
            </span>
            <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              Curated Hotels &amp; Resorts
            </span>
          </div>
          <div className="border-l border-[#A68966] pl-5">
            <span className="font-serif text-4xl text-[#1A1A1A] md:text-5xl">
              {HOTELS.length * 3}
            </span>
            <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              Signature Room Categories
            </span>
          </div>
          <div className="border-l border-[#A68966] pl-5">
            <span className="font-serif text-4xl text-[#A68966] md:text-5xl">
              {UPCOMING_DESTINATIONS.length}
            </span>
            <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              Upcoming Sanctuaries
            </span>
          </div>
        </div>
      </section>

      {/* Narrative Split */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="group relative aspect-[4/4.3] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                <Image
                  src={MEDIA.rajasthanRoyalArch}
                  alt="Crafted heritage stonework across Choice2stayhotels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-5 left-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                  CRAFT &amp; STEWARDSHIP
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                A CURATED COLLECTION
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#1A1A1A] md:text-5xl">
                Designed around how{" "}
                <em className="italic text-[#A68966]">travelers truly rest.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#66605A]">
                Rather than replicating identical blueprints from city to mountain, Choice2stayhotels partners with character-rich estates that already carry the soul of their terrain. Our collection spans lush sal-forest sanctuaries in Jim Corbett, spiritual riverside retreats in Rishikesh, colonial pine ridges in Kasauli and Kasol, royal Rajasthani palaces in Udaipur and Kukas - Jaipur, and refined business suites in Noida.
              </p>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#66605A]">
                Guided by a shared dedication to personal warmth, regional kitchens, and considered architecture, we continue expanding thoughtfully toward eleven new coastal, hill, and heritage havens across India.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-3 bg-[#161616] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  EXPLORE OUR PROPERTIES ↗
                </Link>
                <Link
                  href="/upcoming"
                  className="inline-flex items-center gap-2 border border-[rgba(26,26,26,0.22)] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                >
                  UPCOMING PIPELINE ↗
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-[#161616] py-20 text-[#FAF8F5] lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              FOUR GUIDING PRINCIPLES
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#FAF8F5] md:text-5xl">
              What shapes <em className="italic text-[#A68966]">every welcome.</em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 border-l border-t border-[rgba(250,248,245,0.14)] md:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PRINCIPLES.map((p) => (
              <div
                key={p.index}
                className="border-b border-r border-[rgba(250,248,245,0.14)] p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.2em] text-[#A68966]">
                    {p.index}.
                  </span>
                  <span className="text-lg text-[#A68966]" aria-hidden="true">
                    {p.glyph}
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-2xl font-normal text-[#FAF8F5]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/70">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
