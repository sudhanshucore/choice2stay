"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PRELOADER_STORAGE_KEY = "c2s_preloader_seen";

let dismissedInMemory = false;
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function dismissPreloader() {
  if (dismissedInMemory) return;
  dismissedInMemory = true;
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  listeners.forEach((listener) => listener());
}

function getClientSnapshot(): boolean {
  if (dismissedInMemory) return false;
  try {
    return !window.sessionStorage.getItem(PRELOADER_STORAGE_KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function Preloader() {
  const isVisible = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Fallback safety timer in case reduced-motion skips animation callbacks
    const fallbackTimer = window.setTimeout(() => {
      dismissPreloader();
    }, 1750);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
      }}
    >
      {isVisible && (
        <motion.div
          key="c2s-editorial-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Choice2stayhotels"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 h-[100dvh] z-[100] flex flex-col items-center justify-center bg-[#162A24] px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-center select-none"
        >
          {/* Center Luxury Stack */}
          <div className="flex flex-col items-center">
            {/* Antique Gold Four-Point Star */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 text-[#C5A47E]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" />
              </svg>
            </motion.div>

            {/* Masked Upward Wordmark Reveal */}
            <div className="overflow-hidden py-1">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block font-serif text-2xl font-normal uppercase tracking-[0.22em] text-[#FAF8F5] sm:text-3xl md:text-4xl"
              >
                CHOICE2STAYHOTELS
              </motion.span>
            </div>

            {/* Subtle Uppercase Sub-label */}
            <div className="mt-3 overflow-hidden">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A47E]/80"
              >
                CURATED LUXURY STAYS ACROSS INDIA
              </motion.span>
            </div>

            {/* Hairline Horizontal Progress Bar */}
            <div className="mt-8 h-[1px] w-40 overflow-hidden bg-white/15">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() => {
                  dismissPreloader();
                }}
                className="h-full bg-[#C5A47E]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
