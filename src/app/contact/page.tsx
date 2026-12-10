import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
  { label: "Contact", href: "/contact" },
];

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Hotel Reservations in Noida",
  description:
    "Find phone and email details for Choice2stayhotels reservations, wedding planning and corporate sales, plus office hours and directions for Noida.",
  image: {
    url: MEDIA.modernHotelLounge,
    alt: "Choice2stayhotels concierge lounge",
  },
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="CONCIERGE & SALES OFFICES"
        title="Always warm,"
        titleAccent="always attentive."
        subtitle="Connect with our central reservations office for stay enquiries, multi-day destination weddings, corporate offsites, and partnership conversations."
        image={MEDIA.modernHotelLounge}
        imageAlt="Choice2stayhotels concierge lounge"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F2EDE4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Offices Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-8">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  01. CENTRAL RESERVATIONS
                </span>
                <h2 className="mt-3 font-serif text-3xl text-[#1A1A1A]">
                  Guest Reservations Desk
                </h2>
                <div className="mt-6 space-y-4 text-sm text-[#66605A]">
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
                      Chat on WhatsApp ({PRIMARY_PHONE}) ↗
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-[#A68966]" />
                    <span>{RESERVATIONS_DESK.hours}</span>
                  </div>
                </div>
              </div>

              <div className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-8">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                  02. CORPORATE &amp; WEDDING SALES
                </span>
                <h2 className="mt-3 font-serif text-3xl text-[#1A1A1A]">
                  Noida Regional Office
                </h2>
                <div className="mt-6 space-y-4 text-sm text-[#66605A]">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 shrink-0 text-[#A68966]" />
                    <span>Choice2stayhotels Hospitality Group</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68966]" />
                    <span>{RESERVATIONS_DESK.officeAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#A68966]" />
                    <div className="flex flex-wrap items-center gap-x-2">
                      <a
                        href={`tel:${PRIMARY_PHONE_TEL}`}
                        className="text-[#1A1A1A] hover:text-[#A68966]"
                      >
                        {PRIMARY_PHONE}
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
                      href={`mailto:${EMAIL}`}
                      className="break-all text-[#1A1A1A] hover:text-[#A68966]"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7">
              <BookingInquiryForm mode="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
