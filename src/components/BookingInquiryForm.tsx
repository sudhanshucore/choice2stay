"use client";

import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  buildWhatsAppHref,
  EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_TEL,
} from "@/config/contact";
import { ACTIVE_LOCATIONS, UPCOMING_DESTINATIONS } from "@/data/locations";
import { HOTELS } from "@/data/hotels";

export type InquiryMode = "booking" | "wedding" | "corporate" | "upcoming" | "contact";

interface BookingInquiryFormProps {
  mode: InquiryMode;
  initialLocation?: string;
  initialHotel?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialRoom?: string;
  initialOffer?: string;
  initialDestination?: string;
}

export function BookingInquiryForm({
  mode,
  initialLocation = "",
  initialHotel = "",
  initialCheckIn = "",
  initialCheckOut = "",
  initialRoom = "",
  initialOffer = "",
  initialDestination = "",
}: BookingInquiryFormProps) {
  const defaultLoc = useMemo(() => {
    if (
      initialLocation &&
      ACTIVE_LOCATIONS.some((l) => l.slug === initialLocation)
    ) {
      return initialLocation;
    }
    if (initialHotel) {
      const found = HOTELS.find((h) => h.slug === initialHotel);
      if (found) return found.locationSlug;
    }
    return ACTIVE_LOCATIONS[1].slug; // Jim Corbett default
  }, [initialLocation, initialHotel]);

  const [locationSlug, setLocationSlug] = useState<string>(defaultLoc);
  const availableHotels = useMemo(
    () => HOTELS.filter((h) => h.locationSlug === locationSlug),
    [locationSlug]
  );

  const [hotelSlug, setHotelSlug] = useState<string>(() => {
    if (initialHotel && HOTELS.some((h) => h.slug === initialHotel)) {
      return initialHotel;
    }
    const matching = HOTELS.filter((h) => h.locationSlug === defaultLoc);
    return matching[0]?.slug ?? HOTELS[0].slug;
  });

  const selectedHotelObj = useMemo(
    () => HOTELS.find((h) => h.slug === hotelSlug),
    [hotelSlug]
  );

  const [roomName, setRoomName] = useState<string>(initialRoom);
  const [upcomingDest, setUpcomingDest] = useState<string>(
    initialDestination || UPCOMING_DESTINATIONS[0].name
  );
  const [checkIn, setCheckIn] = useState<string>(initialCheckIn);
  const [checkOut, setCheckOut] = useState<string>(initialCheckOut);
  const [guests, setGuests] = useState<string>(
    mode === "wedding" ? "150 - 300 Guests" : mode === "corporate" ? "40 - 120 Delegates" : "2 Adults"
  );
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>(() =>
    initialOffer === "seasonal"
      ? "Enquiring about Seasonal & Festive Stay Privileges."
      : ""
  );
  const [error, setError] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleLocationSwitch = (newLoc: string) => {
    setLocationSlug(newLoc);
    const list = HOTELS.filter((h) => h.locationSlug === newLoc);
    if (list.length > 0) {
      setHotelSlug(list[0].slug);
      setRoomName("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please share your full name, email address, and contact telephone so our desk can respond promptly.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (checkIn && checkOut && checkOut < checkIn) {
      setError("Departure date must be on or after the check-in date.");
      return;
    }
    setError("");
    const code = `C2S-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  if (submittedRef) {
    return (
      <div className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-8 md:p-12">
        <div className="flex items-center gap-3 text-[#A68966]">
          <CheckCircle2 className="h-6 w-6" />
          <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
            REQUEST RECEIVED &middot; {submittedRef}
          </span>
        </div>
        <h3 className="mt-4 font-serif text-3xl font-normal text-[#1A1A1A] md:text-4xl">
          Thank you, <em className="italic text-[#A68966]">{fullName}.</em>
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#66605A]">
          Your {mode === "wedding" ? "celebration" : mode === "corporate" ? "corporate retreat" : mode === "upcoming" ? "pre-launch" : "stay"} enquiry has been registered for the Choice2stayhotels reservations desk (<strong className="font-medium text-[#1A1A1A]">{EMAIL}</strong>). A dedicated hospitality specialist will reach out to <strong className="font-medium text-[#1A1A1A]">{email}</strong> and <strong className="font-medium text-[#1A1A1A]">{phone}</strong> within 4 business hours, or connect immediately via <a href={buildWhatsAppHref()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#A68966]">WhatsApp</a> or <a href={`tel:${PRIMARY_PHONE_TEL}`} className="underline underline-offset-4 hover:text-[#A68966]">{PRIMARY_PHONE}</a>.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[rgba(26,26,26,0.12)] py-5 text-xs sm:grid-cols-3">
          <div>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#A68966]">
              SELECTION
            </span>
            <span className="mt-1 block font-medium text-[#1A1A1A]">
              {mode === "upcoming"
                ? `Upcoming · ${upcomingDest}`
                : selectedHotelObj?.name ?? "General Portfolio"}
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#A68966]">
              DATES / WINDOW
            </span>
            <span className="mt-1 block font-medium text-[#1A1A1A]">
              {checkIn ? `${checkIn}${checkOut ? ` → ${checkOut}` : ""}` : "Flexible dates"}
            </span>
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#A68966]">
              PARTY SIZE
            </span>
            <span className="mt-1 block font-medium text-[#1A1A1A]">{guests}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="mt-8 inline-flex items-center gap-2 border border-[#1A1A1A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1A1A1A] transition-colors hover:bg-[#161616] hover:text-[#FAF8F5]"
        >
          SUBMIT ANOTHER ENQUIRY ↗
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[rgba(26,26,26,0.14)] bg-[#FAF8F5] p-6 md:p-10"
    >
      <div className="mb-8 border-b border-[rgba(26,26,26,0.12)] pb-5">
        <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
          DIRECT CONCIERGE DESK
        </span>
        <h3 className="mt-2 font-serif text-3xl font-normal text-[#1A1A1A]">
          {mode === "wedding" && "Design your destination wedding."}
          {mode === "corporate" && "Plan a bespoke executive offsite."}
          {mode === "upcoming" && "Register pre-launch & buyout interest."}
          {mode === "booking" && "Tailor your reservation enquiry."}
          {mode === "contact" && "Send a message to our reservations desk."}
        </h3>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 border border-[#A68966] bg-[#F2EDE4] px-4 py-3 text-xs text-[#1A1A1A]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {mode === "upcoming" ? (
          <label className="block md:col-span-2">
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              UPCOMING DESTINATION OF INTEREST
            </span>
            <select
              value={upcomingDest}
              onChange={(e) => setUpcomingDest(e.target.value)}
              className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
            >
              {UPCOMING_DESTINATIONS.map((d) => (
                <option key={d.slug} value={d.name}>
                  {d.name} ({d.state}) — {d.expectedLaunch}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <>
            <label className="block">
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
                DESTINATION
              </span>
              <select
                value={locationSlug}
                onChange={(e) => handleLocationSwitch(e.target.value)}
                className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
              >
                {ACTIVE_LOCATIONS.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
                PROPERTY
              </span>
              <select
                value={hotelSlug}
                onChange={(e) => {
                  setHotelSlug(e.target.value);
                  setRoomName("");
                }}
                className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
              >
                {availableHotels.map((h) => (
                  <option key={h.slug} value={h.slug}>
                    {h.name}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}

        {mode === "booking" && selectedHotelObj && (
          <label className="block md:col-span-2">
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
              PREFERRED ROOM CATEGORY
            </span>
            <select
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
            >
              <option value="">Any Available Luxury Category</option>
              {selectedHotelObj.rooms.map((room) => (
                <option key={room.id} value={room.name}>
                  {room.index}. {room.name} ({room.startingRate})
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            CHECK-IN / PREFERRED START DATE
          </span>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => {
              const nextIn = e.target.value;
              setCheckIn(nextIn);
              if (nextIn && checkOut && nextIn > checkOut) {
                setCheckOut(nextIn);
              }
            }}
            className="mt-2 min-h-[48px] w-full min-w-0 appearance-none rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            CHECK-OUT / DEPARTURE DATE
          </span>
          <input
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-2 min-h-[48px] w-full min-w-0 appearance-none rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            FULL NAME *
          </span>
          <input
            type="text"
            required
            placeholder="e.g. Aarav Singhania"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] placeholder:text-[#66605A]/60 focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            GUEST COUNT / GROUP SIZE
          </span>
          <input
            type="text"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            EMAIL ADDRESS *
          </span>
          <input
            type="email"
            required
            placeholder="guest@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] placeholder:text-[#66605A]/60 focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            TELEPHONE / WHATSAPP *
          </span>
          <input
            type="tel"
            required
            placeholder="+91 81302 50578"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] placeholder:text-[#66605A]/60 focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#66605A]">
            BESPOKE PREFERENCES OR REQUIREMENTS
          </span>
          <textarea
            rows={4}
            placeholder="Airport transfers, safari bookings, room proximity, banquet layout, or dietary preferences..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-2 w-full rounded-none border border-[rgba(26,26,26,0.18)] bg-transparent px-4 py-3 text-base text-[#1A1A1A] placeholder:text-[#66605A]/60 focus:border-[#A68966] focus:outline-none md:text-sm"
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(26,26,26,0.12)] pt-6">
        <div className="space-y-1 text-xs text-[#66605A]">
          <p>
            Desk recipient:{" "}
            <a href={`mailto:${EMAIL}`} className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#A68966]">
              {EMAIL}
            </a>{" "}
            &middot;{" "}
            <a href={`tel:${PRIMARY_PHONE_TEL}`} className="text-[#1A1A1A] hover:text-[#A68966]">
              {PRIMARY_PHONE}
            </a>
          </p>
          <p>
            Or chat instantly via{" "}
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#A68966] underline underline-offset-4 hover:text-[#1A1A1A]"
            >
              WhatsApp Reservations ↗
            </a>
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#161616] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966] sm:w-auto"
        >
          SEND AN ENQUIRY <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
