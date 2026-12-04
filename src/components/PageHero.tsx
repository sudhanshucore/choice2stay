import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SITE_ORIGIN } from "@/config/site";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[48svh] items-end overflow-hidden border-b border-[rgba(26,26,26,0.12)] bg-[#161616] text-[#FAF8F5] lg:min-h-[60svh]">
      {breadcrumbs && breadcrumbs.length > 1 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map(({ label, href }, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: label,
              item: new URL(href, SITE_ORIGIN).href,
            })),
          }}
        />
      )}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#161616]/85 via-[#161616]/55 to-[#161616]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/90 via-transparent to-[#161616]/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 py-16 md:px-10 lg:px-14 lg:py-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[10px] tracking-[0.2em] text-[#FAF8F5]/70 uppercase">
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {idx < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="transition-colors hover:text-[#DFC39D]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[#DFC39D]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#DFC39D]">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl lg:text-7xl">
          {title}{" "}
          {titleAccent && (
            <em className="italic font-normal text-[#DFC39D]">{titleAccent}</em>
          )}
        </h1>
        <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#FAF8F5]/85 md:text-base">
          {subtitle}
        </p>

        {ctaLabel && ctaHref && (
          <div className="mt-8">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-3 border border-[#FAF8F5] bg-[#FAF8F5] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#161616] transition-colors hover:border-[#A68966] hover:bg-[#A68966] hover:text-[#FAF8F5]"
            >
              {ctaLabel} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
