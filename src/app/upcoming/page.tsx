import Image from "next/image";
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
import { UPCOMING_DESTINATIONS } from "@/data/locations";
import { UPCOMING_MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Upcoming", href: "/upcoming" },
];

export const metadata = pageMetadata({
  path: "/upcoming",
  title: "Upcoming Hotel & Resort Destinations",
  description:
    "Preview 11 upcoming Choice2stayhotels destinations, including Goa, Delhi, Nainital, Jaipur and Jodhpur. Explore planned stays and experiences.",
  image: {
    url: UPCOMING_MEDIA.coastalPoolVilla,
    alt: "Upcoming coastal and heritage luxury retreats by Choice2stayhotels",
  },
});

export default function UpcomingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="FUTURE SANCTUARIES · 11 DESTINATIONS"
        title="Eleven new worlds"
        titleAccent="taking shape."
        subtitle="From Konkan coast sunset decks and Garhwal mist ridges to heritage Marwar sandstone estates — explore Choice2stayhotels' expanding hospitality horizon."
        image={UPCOMING_MEDIA.coastalPoolVilla}
        imageAlt="Upcoming coastal and heritage luxury retreats by Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="mb-14 max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              EXPANSION PIPELINE
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Where we open <em className="italic text-[#A68966]">next.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_DESTINATIONS.map((dest, idx) => (
              <Reveal
                key={dest.slug}
                delay={(idx % 3) * 0.05}
                className="group flex flex-col justify-between border border-[rgba(26,26,26,0.12)] bg-[#FAF8F5]"
              >
                <div id={dest.slug} className="scroll-mt-28">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EDE4]">
                    <Image
                      src={dest.previewImage}
                      alt={`${dest.name} upcoming luxury sanctuary preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
                      {dest.index}. COMING SOON
                    </span>
                    <span className="absolute bottom-3 right-3 bg-[#161616]/85 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#DFC39D]">
                      {dest.expectedLaunch}
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A68966]">
                      {dest.state} &middot; {dest.category}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-normal text-[#1A1A1A]">
                      {dest.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#66605A]">
                      {dest.concept}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[rgba(26,26,26,0.1)] pt-4">
                      {dest.plannedOfferings.map((item) => (
                        <span
                          key={item}
                          className="border border-[rgba(26,26,26,0.14)] bg-[#F2EDE4]/60 px-2.5 py-1 text-[10px] tracking-[0.06em] text-[#1A1A1A]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-launch & Partnership Form */}
      <section className="bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              EARLY ACCESS &amp; GROUP BUYOUTS
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#1A1A1A] md:text-5xl">
              Pre-launch <em className="italic text-[#A68966]">enquiries.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#66605A]">
              Planning a 2027 wedding, destination buyout, or hospitality partnership in one of our eleven upcoming addresses? Connect with our development &amp; pre-opening desk.
            </p>
          </div>
          <BookingInquiryForm mode="upcoming" />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#66605A]">
            <span>Pre-Opening &amp; Development Desk:</span>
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
