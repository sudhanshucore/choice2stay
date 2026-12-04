import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF8F5] px-6 py-24 text-center">
      <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#A68966]">
        CHOICE2STAYHOTELS &middot; 404
      </span>
      <h1 className="mt-4 font-serif text-5xl font-normal text-[#1A1A1A] md:text-6xl">
        This path seems <em className="italic text-[#A68966]">unmapped.</em>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#66605A]">
        The sanctuary or destination page you requested could not be found. Return to our curated collection across India.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#161616] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#A68966]"
        >
          RETURN HOME ↗
        </Link>
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 border border-[rgba(26,26,26,0.22)] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:border-[#A68966] hover:text-[#A68966]"
        >
          VIEW DESTINATIONS ↗
        </Link>
      </div>
    </section>
  );
}
