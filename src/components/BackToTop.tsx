"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 400;
    setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setVisible(window.scrollY > 400);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-3 md:right-6 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 pr-[env(safe-area-inset-right)]"
        >
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Back to top"
            title="Back to top"
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A47E]/60 bg-[#162A24] text-[#FAF8F5] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#C5A47E] hover:text-[#162A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A47E] focus-visible:ring-offset-2"
          >
            {/* Subtle Antique Gold Circular Scroll-Progress Ring */}
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[50px] w-[50px] -translate-x-1/2 -translate-y-1/2 -rotate-90"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="#C5A47E"
                strokeWidth="1.25"
                strokeOpacity="0.2"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="#C5A47E"
                strokeWidth="1.75"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>

            <ArrowUp
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
