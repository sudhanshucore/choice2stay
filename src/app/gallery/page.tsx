import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/GalleryClient";
import { getAllGalleryPhotos } from "@/data/hotels";
import { MEDIA } from "@/data/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/gallery",
  title: "Hotel, Resort & Destination Photo Gallery",
  description:
    "Browse the Choice2stayhotels photo gallery for suites, resort pools, wedding settings and landscapes across seven Indian destinations.",
});

export default function GalleryPage() {
  const photos = getAllGalleryPhotos();

  return (
    <>
      <PageHero
        eyebrow="PHOTO JOURNAL · VISUAL NOTES"
        title="Moments gathered"
        titleAccent="across seven landscapes."
        subtitle="Filter by destination and select any photograph to view full-screen details from our sanctuaries."
        image={MEDIA.udaipurHeritageView}
        imageAlt="Curated travel photography across Choice2stayhotels"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery" }]}
      />

      <section className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <GalleryClient photos={photos} />
        </div>
      </section>
    </>
  );
}
