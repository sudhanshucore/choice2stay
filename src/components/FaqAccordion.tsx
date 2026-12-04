"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EditorialFaq } from "@/types/hospitality";

interface FaqAccordionProps {
  items: EditorialFaq[];
  eyebrow?: string;
  heading?: string;
  headingAccent?: string;
  subtitle?: string;
}

export function FaqAccordion({
  items,
  eyebrow = "BEFORE YOU ARRIVE",
  heading = "Good to",
  headingAccent = "know.",
  subtitle = "Thoughtful clarity ahead of your check-in, celebrations, and regional transfers.",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[rgba(26,26,26,0.12)] bg-[#FAF8F5] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              {eyebrow}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#1A1A1A] md:text-5xl">
              {heading} <em className="italic text-[#A68966]">{headingAccent}</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#66605A]">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[rgba(26,26,26,0.12)]">
              {items.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="border-b border-[rgba(26,26,26,0.12)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#A68966]"
                    >
                      <span className="flex items-baseline gap-4 pr-4">
                        <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#A68966]">
                          {String(index + 1).padStart(2, "0")}.
                        </span>
                        <span className="font-serif text-xl font-normal text-[#1A1A1A] md:text-2xl">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[rgba(26,26,26,0.16)] text-base font-light transition-transform duration-300 ${
                          isOpen ? "rotate-45 border-[#A68966] text-[#A68966]" : "text-[#1A1A1A]"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-9 pr-10 text-sm leading-relaxed text-[#66605A] md:text-[15px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
