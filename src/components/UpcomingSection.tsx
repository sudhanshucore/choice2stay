import Link from "next/link";
import { UPCOMING_DESTINATIONS } from "@/data/locations";
import { Reveal } from "./Reveal";

export function UpcomingSection() {
  return (
    <section className="border-y border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-20 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966]">
              ON THE HORIZON · 11 NEW ADDRESSES
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-6xl">
              Upcoming{" "}
              <em className="italic text-[#A68966]">sanctuaries.</em>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#66605A]">
              From coastal villas in Goa and heritage havelis across Rajasthan to quiet Himalayan ridge estates, eleven future destinations are taking shape.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/upcoming"
              className="inline-flex shrink-0 items-center gap-3 border border-[#1A1A1A] bg-[#161616] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:border-[#A68966] hover:bg-[#A68966]"
            >
              PRE-LAUNCH ENQUIRY <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 border-l border-t border-[rgba(26,26,26,0.14)] sm:grid-cols-2 lg:grid-cols-4">
          {UPCOMING_DESTINATIONS.map((dest) => (
            <Link
              key={dest.slug}
              href={`/upcoming#${dest.slug}`}
              className="group flex flex-col justify-between border-b border-r border-[rgba(26,26,26,0.14)] bg-[#FAF8F5]/60 p-6 transition-colors duration-300 hover:bg-[#161616] hover:text-[#FAF8F5]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#A68966]">
                  {dest.index}.
                </span>
                <span className="border border-[rgba(26,26,26,0.18)] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#66605A] transition-colors group-hover:border-[#A68966] group-hover:text-[#A68966]">
                  COMING SOON
                </span>
              </div>

              <div className="mt-8">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#66605A] transition-colors group-hover:text-[#FAF8F5]/60">
                  {dest.state}
                </span>
                <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1A1A] transition-colors group-hover:text-[#FAF8F5]">
                  {dest.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#66605A] transition-colors group-hover:text-[#FAF8F5]/70">
                  {dest.category} &middot; {dest.expectedLaunch}
                </p>
              </div>
            </Link>
          ))}

          {/* 12th Editorial Slot balancing 4x3 Grid cleanly */}
          <Link
            href="/upcoming"
            className="group flex flex-col justify-between border-b border-r border-[rgba(26,26,26,0.14)] bg-[#161616] p-6 text-[#FAF8F5] transition-colors hover:bg-[#A68966] hover:text-[#161616]"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A68966] group-hover:text-[#161616]">
              EXPANSION &amp; PARTNERSHIPS
            </span>
            <div className="mt-8">
              <p className="font-serif text-2xl leading-snug">
                Register early access for group &amp; destination buyouts.
              </p>
              <span className="mt-4 inline-block text-[11px] font-medium uppercase tracking-[0.18em]">
                EXPLORE PIPELINE ↗
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
