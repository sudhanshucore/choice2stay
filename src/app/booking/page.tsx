import { MessageCircle, Phone, Mail, ShieldCheck } from "lucide-react";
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
import { RESERVATIONS_DESK } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Booking", href: "/booking" },
];

export const metadata = pageMetadata({
  path: "/booking",
  title: "Hotel Reservations & Booking Enquiries",
  description:
    "Plan a stay with Choice2stayhotels. Choose an Indian destination, property, room category and travel dates for your booking enquiry.",
  image: {
    url: MEDIA.suiteReflectionPool,
    alt: "Luxury suite reflection pool at Choice2stayhotels",
  },
});

interface BookingPageProps {
  searchParams: Promise<{
    location?: string;
    hotel?: string;
    checkin?: string;
    checkout?: string;
    room?: string;
    offer?: string;
  }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const sp = await searchParams;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="RESERVATIONS & AVAILABILITY"
        title="Reserve your"
        titleAccent="next escape."
        subtitle="Confirm availability, bespoke room requests, airport transfers, or seasonal privileges directly with the Choice2stayhotels reservations desk."
        image={MEDIA.suiteReflectionPool}
        imageAlt="Luxury suite reflection pool at Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <BookingInquiryForm
                key={`${sp.location ?? ""}-${sp.hotel ?? ""}-${sp.room ?? ""}-${sp.offer ?? ""}-${sp.checkin ?? ""}-${sp.checkout ?? ""}`}
                mode="booking"
                initialLocation={sp.location ?? ""}
                initialHotel={sp.hotel ?? ""}
                initialCheckIn={sp.checkin ?? ""}
                initialCheckOut={sp.checkout ?? ""}
                initialRoom={sp.room ?? ""}
                initialOffer={sp.offer ?? ""}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-8">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  DIRECT RESERVATIONS DESK
                </span>
                <h3 className="mt-3 font-serif text-3xl text-[#1A1A1A]">
                  Prefer personal <em className="italic text-[#A68966]">assistance?</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#66605A]">
                  Speak directly with our regional hospitality specialists for multi-room family itineraries, safari permit guidance, or custom stays.
                </p>

                <div className="mt-6 space-y-4 border-t border-[rgba(26,26,26,0.12)] pt-6 text-sm">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#A68966]" />
                    <a
                      href={`tel:${PRIMARY_PHONE_TEL}`}
                      className="text-[#1A1A1A] hover:text-[#A68966]"
                    >
                      {PRIMARY_PHONE}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#A68966]" />
                    <a
                      href={`tel:${SECONDARY_PHONE_TEL}`}
                      className="text-[#1A1A1A] hover:text-[#A68966]"
                    >
                      {SECONDARY_PHONE}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#A68966]" />
                    <a
                      href={`mailto:${EMAIL}`}
                      className="break-all text-[#1A1A1A] hover:text-[#A68966]"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#A68966]" />
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#A68966] underline underline-offset-4 hover:text-[#1A1A1A]"
                    >
                      WhatsApp Reservations ↗
                    </a>
                  </div>
                  <p className="text-xs text-[#66605A]">{RESERVATIONS_DESK.hours}</p>
                </div>
              </div>

              <div className="border border-[rgba(26,26,26,0.14)] bg-[#161616] p-8 text-[#FAF8F5]">
                <div className="flex items-center gap-2.5 text-[#A68966]">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
                    DIRECT BOOKING ASSURANCE
                  </span>
                </div>
                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-[#FAF8F5]/80">
                  <li>✧ Best seasonal room availability across all 11 properties</li>
                  <li>◈ Complimentary priority request handling for adjoining suites</li>
                  <li>☼ Direct safari, yoga, and heritage excursion planning</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
