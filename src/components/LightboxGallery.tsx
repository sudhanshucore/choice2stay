"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryPhoto } from "@/types/hospitality";

interface LightboxGalleryProps {
  photos: GalleryPhoto[];
  columns?: "editorial" | "grid";
}

export function LightboxGallery({
  photos,
  columns = "editorial",
}: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((curr) =>
      curr === null ? null : (curr - 1 + photos.length) % photos.length
    );
  }, [photos.length]);
  const next = useCallback(() => {
    setActiveIndex((curr) =>
      curr === null ? null : (curr + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  return (
    <>
      <div
        className={
          columns === "editorial"
            ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
            : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {photos.map((photo, index) => {
          const spanClass =
            columns === "editorial"
              ? index === 0
                ? "lg:col-span-6 aspect-[16/11]"
                : index === 1 || index === 2
                  ? "lg:col-span-3 aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/4.4]"
                  : index === 3
                    ? "lg:col-span-4 aspect-[4/3]"
                    : index === 4
                      ? "lg:col-span-4 aspect-[4/3]"
                      : "lg:col-span-4 aspect-[4/3]"
              : "aspect-[4/3]";

          return (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${photo.caption} in lightbox`}
              className={`group relative overflow-hidden rounded-[2px] border border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A68966] ${spanClass}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/75 via-[#161616]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#FAF8F5]">
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.22em] text-[#E6D5BC]">
                    {photo.category}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug">
                    {photo.caption}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#FAF8F5]/40 bg-[#161616]/40 text-base transition-colors group-hover:border-[#A68966] group-hover:bg-[#A68966]">
                  +
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeIndex !== null && photos[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label={photos[activeIndex].caption}
            onClick={close}
            className="fixed inset-0 h-[100dvh] z-[70] flex items-center justify-center bg-[#161616]/95 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] md:p-10 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center border border-[#FAF8F5]/25 bg-[#161616]/70 text-[#FAF8F5] transition-colors hover:border-[#A68966] hover:text-[#A68966] md:right-6 md:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photograph"
              className="hidden md:flex absolute left-8 top-1/2 z-10 -translate-y-1/2 h-11 w-11 items-center justify-center border border-[#FAF8F5]/25 bg-[#161616]/70 text-[#FAF8F5] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photograph"
              className="hidden md:flex absolute right-8 top-1/2 z-10 -translate-y-1/2 h-11 w-11 items-center justify-center border border-[#FAF8F5]/25 bg-[#161616]/70 text-[#FAF8F5] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                const delta = endX - touchStartX.current;
                touchStartX.current = null;
                if (delta > 45) prev();
                else if (delta < -45) next();
              }}
              className="relative flex max-h-[86dvh] w-full max-w-5xl flex-col"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-[#FAF8F5]/15 bg-[#111]">
                <Image
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-[#FAF8F5]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#A68966]">
                    {photos[activeIndex].category}
                  </span>
                  <p className="mt-1 font-serif text-lg sm:text-xl">
                    {photos[activeIndex].caption}
                  </p>
                </div>
                <span className="shrink-0 text-xs tracking-[0.2em] text-[#FAF8F5]/60">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
              </div>

              {/* Mobile Tap Controls */}
              <div className="mt-4 flex items-center justify-between gap-3 md:hidden">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="inline-flex h-11 min-w-[110px] items-center justify-center gap-2 border border-[#FAF8F5]/25 bg-[#161616]/80 px-4 text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]"
                >
                  <ChevronLeft className="h-4 w-4" /> PREV
                </button>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#FAF8F5]/45">
                  Swipe
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="inline-flex h-11 min-w-[110px] items-center justify-center gap-2 border border-[#FAF8F5]/25 bg-[#161616]/80 px-4 text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]"
                >
                  NEXT <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
