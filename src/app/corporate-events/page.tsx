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
  { label: "Corporate Events", href: "/corporate-events" },
];

export const metadata = pageMetadata({
  path: "/corporate-events",
  title: "Corporate Event Venues & Team Retreats",
  description:
    "Find meeting rooms, conference venues and team offsites with Choice2stayhotels in Noida, Jim Corbett, Jaipur, Rishikesh and Kasauli.",
  image: {
    url: MEDIA.executiveConference,
    alt: "Executive boardroom and conference lounge at Choice2stayhotels",
  },
});

const MICE_PILLARS = [
  {
    index: "01",
    glyph: "◈",
    title: "Pillarless Convention Halls",
    note: "Flexible theater, cluster, and classroom configurations with acoustic clarity and natural daylight.",
  },
  {
    index: "02",
    glyph: "✦",
    title: "Executive Hospitality",
    note: "Dedicated MICE managers, high-speed fibre connectivity, curated espresso breaks, and private dining.",
  },
  {
    index: "03",
    glyph: "☼",
    title: "Nature Teambuilding",
    note: "Corbett wildlife drives, Rishikesh morning yoga, Aravalli heritage dinners, and Kasauli hillside hikes.",
  },
];

export default function CorporateEventsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="MICE & EXECUTIVE RETREATS"
        title="Where perspective meets"
        titleAccent="effortless logistics."
        subtitle="Seamless urban boardrooms in Noida alongside inspiring wilderness and heritage retreats in Jim Corbett, Jaipur, Udaipur, and the Himalayas."
        image={MEDIA.executiveConference}
        imageAlt="Executive boardroom and conference lounge at Choice2stayhotels"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Corporate Events", href: "/corporate-events" }]}
      />

      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 border-l border-t border-[rgba(26,26,26,0.12)] md:grid-cols-3">
            {MICE_PILLARS.map((item) => (
              <Reveal
                key={item.index}
                className="border-b border-r border-[rgba(26,26,26,0.12)] p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#A68966]">
                    {item.index}.
                  </span>
                  <span className="text-lg text-[#A68966]" aria-hidden="true">
                    {item.glyph}
                  </span>
                </div>
                <h2 className="mt-6 font-serif text-3xl font-normal text-[#1A1A1A]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#66605A]">
                  {item.note}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              CAPACITIES ACROSS THE COLLECTION
            </span>

            {/* Mobile Stacked Capacity Cards */}
            <div className="mt-6 space-y-4 md:hidden">
              {HOTELS.map((hotel) => (
                <div
                  key={hotel.slug}
                  className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-5"
                >
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A68966]">
                    {hotel.locationName}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-[#1A1A1A]">
                    {hotel.name}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#1A1A1A]">
                    {hotel.events.maxCapacity}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#66605A]">
                    {hotel.events.lawnAndHallSummary}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Hairline Comparison Table */}
            <div className="mt-6 hidden overflow-x-auto border border-[rgba(26,26,26,0.14)] md:block">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-[rgba(26,26,26,0.14)] bg-[#F2EDE4] text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Property</th>
                    <th className="px-6 py-4 font-medium">Destination</th>
                    <th className="px-6 py-4 font-medium">Event Capacity</th>
                    <th className="px-6 py-4 font-medium">Setting</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(26,26,26,0.1)] bg-[#FAF8F5]">
                  {HOTELS.map((hotel) => (
                    <tr key={hotel.slug} className="hover:bg-[#F2EDE4]/40">
                      <td className="px-6 py-4 font-serif text-lg text-[#1A1A1A]">
                        {hotel.name}
                      </td>
                      <td className="px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#A68966]">
                        {hotel.locationName}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#1A1A1A]">
                        {hotel.events.maxCapacity}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#66605A]">
                        {hotel.events.lawnAndHallSummary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              CORPORATE SALES DESK
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Request a corporate <em className="italic text-[#A68966]">proposal.</em>
            </h2>
          </div>
          <BookingInquiryForm mode="corporate" />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#66605A]">
            <span>Direct Corporate &amp; MICE Desk:</span>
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
