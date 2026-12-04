import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/GalleryClient";
import { JsonLd } from "@/components/JsonLd";
import { getAllGalleryPhotos } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
];

export const metadata = pageMetadata({
  path: "/gallery",
  title: "Hotel, Resort & Destination Photo Gallery",
  description:
    "Browse the Choice2stayhotels photo gallery for suites, resort pools, wedding settings and landscapes across seven Indian destinations.",
  image: {
    url: MEDIA.udaipurHeritageView,
    alt: "Curated travel photography across Choice2stayhotels",
  },
});

export default function GalleryPage() {
  const photos = getAllGalleryPhotos();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow="PHOTO JOURNAL · VISUAL NOTES"
        title="Moments gathered"
        titleAccent="across seven landscapes."
        subtitle="Filter by destination and select any photograph to view full-screen details from our sanctuaries."
        image={MEDIA.udaipurHeritageView}
        imageAlt="Curated travel photography across Choice2stayhotels"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <GalleryClient photos={photos} />
        </div>
      </section>
    </>
  );
}
