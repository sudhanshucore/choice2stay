"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import { MEDIA } from "@/data/media";

const REEL_SLIDES = [
  {
    src: MEDIA.heroResortTwilight,
    location: "JIM CORBETT · TRINANTARA RESORT & SPA",
    title: "Twilight reflections across orchid and poolside gardens.",
  },
  {
    src: MEDIA.udaipurPalace,
    location: "UDAIPUR · BHAIRAVGARH PALACE RESORT",
    title: "Sandstone chhatris glowing above the evening Aravallis.",
  },
  {
    src: MEDIA.rishikeshRiverfront,
    location: "RISHIKESH · HOTEL HOLY VIVASA",
    title: "Sacred valley silence beside mountain river currents.",
  },
  {
    src: MEDIA.himalayanPeaks,
    location: "KASOL · KAILASHA HIMALAYAN VILLAGE RESORT",
    title: "Crisp deodar air beneath high Parvati ridges.",
  },
  {
    src: MEDIA.marblePalaceGardens,
    location: "KUKAS - JAIPUR · RAJASTHALI RESORT & SPA",
    title: "Sovereign courtyards crafted for timeless celebrations.",
  },
];

export function CloserLookSection() {
  const [reelOpen, setReelOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!reelOpen || !isPlaying) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [reelOpen, isPlaying]);

  useEffect(() => {
    if (!reelOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReelOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reelOpen]);

  return (
    <>
      <section className="relative overflow-hidden border-y border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-20 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
                A CLOSER LOOK
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-[54px]">
                A little glimpse of{" "}
                <em className="italic text-[#A68966]">life here.</em>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#66605A]">
                Walk through mist-washed Himalayan decks, torch-lit Rajasthani courtyards, and sun-dappled forest pools across our seven destinations — spaces composed for unhurried mornings and enduring memories.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSlide(0);
                    setIsPlaying(true);
                    setReelOpen(true);
                  }}
                  className="inline-flex items-center gap-3 bg-[#161616] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  WATCH VISUAL REEL
                </button>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 border border-[rgba(26,26,26,0.22)] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
                >
                  EXPLORE THE GALLERY ↗
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => {
                  setActiveSlide(0);
                  setIsPlaying(true);
                  setReelOpen(true);
                }}
                aria-label="Open Choice2stayhotels Visual Reel preview"
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#161616] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A68966]"
              >
                <Image
                  src={MEDIA.boutiquePoolCourtyard}
                  alt="Choice2stayhotels visual showcase courtyard pool"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/75 via-[#161616]/25 to-transparent" />

                {/* Center Play Emblem */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#FAF8F5]/60 bg-[#161616]/55 text-[#FAF8F5] backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-[#A68966] group-hover:bg-[#A68966]">
                    <Play className="ml-1 h-6 w-6 fill-current" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FAF8F5]">
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] text-[#E6D5BC] uppercase">
                      THE CHOICE2STAY FILM REEL
                    </span>
                    <p className="mt-1 font-serif text-xl">
                      Seven Indian Landscapes in Motion
                    </p>
                  </div>
                  <span className="hidden sm:inline-block border border-[#FAF8F5]/35 bg-[#161616]/50 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase">
                    05 CHAPTERS ↗
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Film Reel Showcase Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Choice2stayhotels visual showcase reel"
            className="fixed inset-0 h-[100dvh] z-[70] flex items-center justify-center bg-[#161616]/95 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] md:p-10 backdrop-blur-md"
            onClick={() => setReelOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-5xl overflow-y-auto border border-[#FAF8F5]/15 bg-[#111] p-4 md:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3 text-[#FAF8F5]">
                <div className="min-w-0">
                  <span className="text-[10px] tracking-[0.22em] text-[#A68966] uppercase">
                    VISUAL SHOWCASE REEL
                  </span>
                  <p className="truncate font-serif text-lg">Choice2stayhotels Portfolio</p>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#FAF8F5]/20 px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase hover:border-[#A68966] hover:text-[#A68966]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> PAUSE
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> PLAY
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelOpen(false)}
                    aria-label="Close reel"
                    className="flex h-11 w-11 items-center justify-center border border-[#FAF8F5]/20 text-[#FAF8F5] hover:border-[#A68966] hover:text-[#A68966]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (delta > 45) {
                    setActiveSlide((prev) => (prev - 1 + REEL_SLIDES.length) % REEL_SLIDES.length);
                  } else if (delta < -45) {
                    setActiveSlide((prev) => (prev + 1) % REEL_SLIDES.length);
                  }
                }}
                className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-[#161616]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={REEL_SLIDES[activeSlide].src}
                      alt={REEL_SLIDES[activeSlide].title}
                      fill
                      sizes="90vw"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/85 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-[#FAF8F5]">
                  <span className="block text-[10px] tracking-[0.22em] text-[#E6D5BC] uppercase">
                    {REEL_SLIDES[activeSlide].location}
                  </span>
                  <p className="mt-2 font-serif text-2xl md:text-3xl">
                    {REEL_SLIDES[activeSlide].title}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                  {REEL_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.location}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 transition-all duration-300 ${
                        idx === activeSlide
                          ? "w-10 bg-[#A68966]"
                          : "w-4 bg-[#FAF8F5]/25 hover:bg-[#FAF8F5]/50"
                      }`}
                      aria-label={`Jump to chapter ${idx + 1}`}
                    />
                  ))}
                </div>
                <Link
                  href="/booking"
                  onClick={() => setReelOpen(false)}
                  className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A68966] hover:text-[#FAF8F5]"
                >
                  PLAN YOUR STAY ↗
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
