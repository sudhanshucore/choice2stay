"use client";

import {
  DEFAULT_WHATSAPP_MESSAGE,
  DISPLAY_PHONE,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
} from "@/config/contact";

export function FloatingContact() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_WHATSAPP_MESSAGE
  )}`;

  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 md:gap-3 pr-[env(safe-area-inset-right)]"
    >
      {/* WhatsApp Action Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us — chat with Choice2stayhotels reservations"
        className="group relative flex items-center justify-end focus:outline-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none mr-3 hidden md:inline-flex items-center whitespace-nowrap border border-[rgba(250,248,245,0.16)] bg-[#161616] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-lg opacity-0 translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          WhatsApp Us
        </span>
        <span className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border-2 border-white/90 bg-[#25D366] text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[#A68966] group-focus-visible:ring-offset-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M20.8 11.9a8.8 8.8 0 0 1-8.9 8.8 9 9 0 0 1-4.1-1l-4.6 1.2 1.3-4.4A8.8 8.8 0 1 1 20.8 11.9Z" />
            <path d="M8.7 8.1c.3-.4.6-.4.8.1l.9 1.7c.1.3 0 .5-.3.8l-.5.5a8.3 8.3 0 0 0 3.3 3l.6-.7c.2-.3.5-.4.8-.2l1.8.8c.4.2.4.5.2.9-.5 1-1.3 1.4-2.4 1.1-2.2-.5-5.1-3-5.7-5.1-.3-.9-.1-1.5.5-1.9Z" />
          </svg>
        </span>
      </a>

      {/* Phone Call Action Button */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        aria-label={`Call Reservations at ${DISPLAY_PHONE}`}
        className="group relative flex items-center justify-end focus:outline-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none mr-3 hidden md:inline-flex items-center whitespace-nowrap border border-[rgba(250,248,245,0.16)] bg-[#161616] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-lg opacity-0 translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          Call Reservations
        </span>
        <span className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border-2 border-white/90 bg-[#1A362D] text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[#A68966] group-focus-visible:ring-offset-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.2 19.2 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.3 10a16 16 0 0 0 6.7 6.7l1.5-1.7a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z" />
          </svg>
        </span>
      </a>
    </aside>
  );
}
