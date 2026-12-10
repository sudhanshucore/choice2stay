"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  buildWhatsAppHref,
  EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_TEL,
} from "@/config/contact";
import { MEDIA } from "@/data/media";

const SESSION_KEY = "choice2stay_offer_seen_v1";

export function OfferModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = window.sessionStorage.getItem(SESSION_KEY);
      if (seen) return;

      const timer = setTimeout(() => {
        setIsOpen(true);
        window.sessionStorage.setItem(SESSION_KEY, "1");
      }, 3400);

      return () => clearTimeout(timer);
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="seasonal-offer-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#161616]/75 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[rgba(26,26,26,0.16)] bg-[#FAF8F5] shadow-2xl md:grid-cols-12 md:overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close seasonal offer dialog"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center border border-[rgba(26,26,26,0.16)] bg-[#FAF8F5]/95 text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative min-h-[200px] sm:min-h-[240px] md:col-span-5 md:min-h-[400px]">
              <Image
                src={MEDIA.sunsetResortPool}
                alt="Sunset terrace pool at Choice2stayhotels"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F5]">
                <span className="block text-[9px] tracking-[0.22em] text-[#E6D5BC] uppercase">
                  CHOICE2STAYHOTELS
                </span>
                <p className="mt-1 font-serif text-lg">
                  Winter &amp; Festive Escapes
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-10">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                SEASONAL CURATION
              </span>
              <h2
                id="seasonal-offer-title"
                className="mt-3 font-serif text-3xl font-normal leading-tight text-[#1A1A1A] md:text-4xl"
              >
                Make this season <em className="italic text-[#A68966]">memorable.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#66605A]">
                Enjoy complimentary breakfast mornings, curated dining credits, and extended checkout privileges across our 11 sanctuaries in Jim Corbett, Udaipur, Kukas - Jaipur, Rishikesh, Kasauli, Kasol, and Noida.
              </p>

              <div className="mt-5 border-l-2 border-[#A68966] bg-[#F2EDE4] px-4 py-3 text-xs tracking-[0.06em] text-[#1A1A1A]">
                <span className="font-medium">Festive &amp; Long-Stay Privileges</span> — Direct desk:{" "}
                <a href={`tel:${PRIMARY_PHONE_TEL}`} className="underline underline-offset-4 hover:text-[#A68966]">
                  {PRIMARY_PHONE}
                </a>{" "}
                &middot;{" "}
                <a href={`mailto:${EMAIL}`} className="break-all underline underline-offset-4 hover:text-[#A68966]">
                  {EMAIL}
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/booking?offer=seasonal"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex min-h-[44px] items-center gap-3 bg-[#161616] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  ENQUIRE ABOUT OFFERS <span aria-hidden="true">↗</span>
                </Link>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(26,26,26,0.22)] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                >
                  WHATSAPP ↗
                </a>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium tracking-[0.08em] text-[#66605A] underline underline-offset-4 transition-colors hover:text-[#1A1A1A]"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
