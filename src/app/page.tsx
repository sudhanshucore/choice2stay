import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { HotelCollectionSection } from "@/components/HotelCollectionSection";
import { CloserLookSection } from "@/components/CloserLookSection";
import { UpcomingSection } from "@/components/UpcomingSection";
import { LightboxGallery } from "@/components/LightboxGallery";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_ORIGIN } from "@/config/site";
import { HOMEPAGE_FAQS, RESERVATIONS_DESK } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { DEFAULT_SOCIAL_IMAGE, faqJsonLd, pageMetadata } from "@/lib/seo";
import { GalleryPhoto } from "@/types/hospitality";

const homeUrl = `${SITE_ORIGIN}/`;
const description =
  "Discover 11 luxury hotels and resorts across India, from Jim Corbett and Rishikesh to Udaipur and Jaipur. Explore stays, wedding venues and corporate retreats.";

export const metadata = pageMetadata({
  path: "/",
  title: `Luxury Hotels & Resorts in India | ${SITE_NAME}`,
  description,
});

const FOUR_PILLARS = [
  {
    index: "01",
    glyph: "✧",
    title: "Curated Stays",
    description:
      "Eleven handpicked estates spanning river sanctuaries, cedar mountain cottages, urban suites, and Mewari hilltop palaces.",
  },
  {
    index: "02",
    glyph: "✦",
    title: "Destination Weddings",
    description:
      "Manicured wilderness orchards, carved palace courtyards, and grand lawns orchestrated for multi-day celebrations.",
  },
  {
    index: "03",
    glyph: "◈",
    title: "Corporate Retreats",
    description:
      "Executive boardrooms, acoustic convention pavilions, and restorative team offsites across seven scenic hubs.",
  },
  {
    index: "04",
    glyph: "☼",
    title: "Wellness & Dining",
    description:
      "Heirloom regional kitchens, Ayurvedic spa pavilions, sunrise yoga terraces, and unhurried poolside afternoons.",
  },
];

const SIGNATURE_EXPERIENCES = [
  {
    index: "01",
    eyebrow: "JIM CORBETT",
    title: "Wildlife Safaris",
    subtitle: "Dawn trails through ancient sal forests.",
    href: "/destinations/jim-corbett",
    image: MEDIA.corbettSafariWilderness,
  },
  {
    index: "02",
    eyebrow: "RISHIKESH",
    title: "Spiritual & Riverfront Calm",
    subtitle: "Sunrise yoga & sacred evening currents.",
    href: "/destinations/rishikesh",
    image: MEDIA.rishikeshRiverfront,
  },
  {
    index: "03",
    eyebrow: "KASAULI & KASOL",
    title: "Himalayan Escapes",
    subtitle: "Cedar verandas, firesides & alpine trails.",
    href: "/destinations/kasol",
    image: MEDIA.himalayanPeaks,
  },
  {
    index: "04",
    eyebrow: "UDAIPUR & JAIPUR",
    title: "Royal Heritage",
    subtitle: "Sandstone chhatris, lakes & tented villas.",
    href: "/destinations/udaipur",
    image: MEDIA.udaipurPalace,
  },
];

const HOME_JOURNAL_PHOTOS: GalleryPhoto[] = [
  {
    src: MEDIA.heroResortTwilight,
    alt: "Twilight swimming pool at Trinantara Resort & Spa in Jim Corbett",
    caption: "Poolside dusk · Trinantara Resort & Spa",
    category: "Jim Corbett",
  },
  {
    src: MEDIA.udaipurPalace,
    alt: "Bhairavgarh Palace Resort overlooking Aravalli hills in Udaipur",
    caption: "Mewari hilltops · Bhairavgarh Palace",
    category: "Udaipur",
  },
  {
    src: MEDIA.pineSanctuary,
    alt: "Royal Pine Resort nestled in Kasauli cedar slopes",
    caption: "Morning pine mist · Royal Pine Resort",
    category: "Kasauli",
  },
  {
    src: MEDIA.fineDiningGreen,
    alt: "Trinantara Cloves botanical dining deck at Trinantara Resort & Spa",
    caption: "Shared tables · Trinantara Cloves",
    category: "Dining",
  },
  {
    src: MEDIA.riverYogaCalm,
    alt: "Illuminated riverside promenade at twilight at Moha Resort in Rishikesh",
    caption: "Riverside twilight · Moha Resort",
    category: "Rishikesh",
  },
  {
    src: MEDIA.marblePalaceGardens,
    alt: "Ceremonial palace gardens at Rajasthali Resort & Spa",
    caption: "Royal courtyard lawns · Kukas - Jaipur",
    category: "Kukas - Jaipur",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${homeUrl}#website`,
              name: SITE_NAME,
              url: homeUrl,
              inLanguage: "en-IN",
              publisher: { "@id": `${homeUrl}#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${homeUrl}#organization`,
              name: SITE_NAME,
              url: homeUrl,
              logo: DEFAULT_SOCIAL_IMAGE.url,
              description,
              areaServed: "India",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "reservations",
                telephone: RESERVATIONS_DESK.phone,
                email: RESERVATIONS_DESK.email,
              },
            },
            {
              ...faqJsonLd(HOMEPAGE_FAQS),
              "@context": undefined,
            },
          ],
        }}
      />
      {/* 2. Full-Bleed Editorial Hero + Quick Discovery Bar */}
      <HeroSection />

      {/* 3. Infinite Marquee Strip */}
      <MarqueeStrip />

      {/* 4. Editorial Brand Story (01. Split Section) */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-6">
              <div className="group relative aspect-[4/4.4] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                <Image
                  src={MEDIA.boutiquePoolCourtyard}
                  alt="Tranquil courtyard garden and pool reflection at Choice2stayhotels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-5 left-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#1A1A1A]">
                  CHOICE2STAY / 01
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                  01.
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  THE CHOICE2STAY PHILOSOPHY
                </span>
              </div>

              <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-[58px]">
                The best journeys{" "}
                <em className="italic text-[#A68966]">take their time.</em>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.85] text-[#66605A] md:text-base">
                Choice2stayhotels was founded on an unhurried conviction: true Indian hospitality cannot be standardized inside glass towers. Instead, each property in our collection mirrors the soil, foliage, craft, and rhythm of its setting.
              </p>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#66605A] md:text-base">
                Whether awakening to peacock calls in Jim Corbett, sipping tea beneath Kasauli pines, celebrating beside Udaipur lakes, or welcoming guests in Noida, every stay is shaped for presence and ease.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-y border-[rgba(26,26,26,0.12)] py-6">
                <div>
                  <span className="block font-serif text-3xl text-[#1A1A1A] md:text-4xl">
                    07
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-[#66605A]">
                    Active Destinations
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-[#1A1A1A] md:text-4xl">
                    11
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-[#66605A]">
                    Curated Properties
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-[#A68966] md:text-4xl">
                    11
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-[#66605A]">
                    Upcoming Havens
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 bg-[#161616] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  DISCOVER OUR STORY <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Our Hotels & Destinations Showcase (02. Interactive Filterable Collection) */}
      <HotelCollectionSection />

      {/* 6. 4-Pillar Experience Overview (Dark Charcoal Section) */}
      <section className="bg-[#161616] py-20 text-[#FAF8F5] lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              THE LITTLE THINGS
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#FAF8F5] md:text-5xl">
              Everything for a{" "}
              <em className="italic text-[#A68966]">considered stay.</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-[rgba(250,248,245,0.14)] sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 0.06}
                className="flex flex-col justify-between border-b border-r border-[rgba(250,248,245,0.14)] p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                    {pillar.index}.
                  </span>
                  <span className="text-lg text-[#A68966]" aria-hidden="true">
                    {pillar.glyph}
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-serif text-2xl font-normal text-[#FAF8F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/70">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. A Closer Look — Visual Film / Showcase Banner */}
      <CloserLookSection />

      {/* 8. Signature Experiences ("MADE FOR MEMORIES") */}
      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              MADE FOR MEMORIES
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-[54px]">
              Experiences that{" "}
              <em className="italic text-[#A68966]">stay with you.</em>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#66605A]">
              Quiet Himalayan ridges, forest safaris, riverside meditation, and royal heritage courtyards tailored to the pace you crave.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.index} delay={idx * 0.06}>
                <Link
                  href={exp.href}
                  className="group flex h-full flex-col justify-between border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]"
                >
                  <div>
                    <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F2EDE4]">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
                          {exp.eyebrow}
                        </span>
                        <span className="font-serif text-base text-[#A68966]">
                          {exp.index}.
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-normal text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                        {exp.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#66605A]">
                        {exp.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[rgba(26,26,26,0.1)] px-6 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors group-hover:text-[#A68966]">
                    EXPLORE DESTINATION ↗
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Destination Weddings & Corporate Events Split (03. & 04.) */}
      <section className="bg-[#FAF8F5] py-20 lg:py-32">
        <div className="mx-auto max-w-[1360px] space-y-24 px-6 md:px-10 lg:space-y-32 lg:px-14">
          {/* 03. Destination Weddings Split */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="group relative aspect-[4/3.5] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                <Image
                  src={MEDIA.weddingBanquet}
                  alt="Destination wedding floral courtyard setup at Choice2stayhotels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-5 left-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#1A1A1A]">
                  CHOICE2STAY / 03
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                  03.
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  DESTINATION WEDDINGS
                </span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl">
                Celebrations framed by{" "}
                <em className="italic text-[#A68966]">palaces &amp; orchards.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#66605A]">
                Host pheras beneath carved sandstone chhatris in Udaipur and Kukas - Jaipur, sangeet evenings across lush sal-forest lawns in Jim Corbett, or serene Vedic vows beside Rishikesh foothills.
              </p>
              <div className="mt-8">
                <Link
                  href="/weddings"
                  className="inline-flex items-center gap-3 bg-[#161616] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  PLAN YOUR CELEBRATION <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* 04. Corporate Retreats Split */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal delay={0.1} className="order-2 lg:order-1 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                  04.
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  CORPORATE &amp; MICE RETREATS
                </span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl">
                Focused leadership away from{" "}
                <em className="italic text-[#A68966]">the routine.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#66605A]">
                From crisp executive boardrooms in Noida and convention halls in Kukas - Jaipur to inspiring mountain offsites in Kasauli and Jim Corbett, our MICE teams pair seamless AV logistics with restorative dining and outdoor teambuilding.
              </p>
              <div className="mt-8">
                <Link
                  href="/corporate-events"
                  className="inline-flex items-center gap-3 border border-[#1A1A1A] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:bg-[#161616] hover:text-[#FAF8F5]"
                >
                  CORPORATE ENQUIRY <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2 lg:col-span-6">
              <div className="group relative aspect-[4/3.5] overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4]">
                <Image
                  src={MEDIA.corporateRetreatHall}
                  alt="Corporate conference & leadership summit venue at Choice2stayhotels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-5 right-5 border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#1A1A1A]">
                  CHOICE2STAY / 04
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Upcoming Locations Showcase */}
      <UpcomingSection />

      {/* 11. Photo Journal + FAQ Accordion */}
      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                PHOTO JOURNAL
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#1A1A1A] md:text-5xl">
                Moments gathered{" "}
                <em className="italic text-[#A68966]">around.</em>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 border-b border-[rgba(26,26,26,0.28)] pb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
            >
              VIEW FULL GALLERY ↗
            </Link>
          </div>

          <LightboxGallery photos={HOME_JOURNAL_PHOTOS} columns="editorial" />
        </div>
      </section>

      <FaqAccordion items={HOMEPAGE_FAQS} />
    </>
  );
}
