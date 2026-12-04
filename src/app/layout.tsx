import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OfferModal } from "@/components/OfferModal";
import { FloatingContact } from "@/components/FloatingContact";
import { Preloader } from "@/components/Preloader";
import { BackToTop } from "@/components/BackToTop";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_NAME, SITE_ORIGIN } from "@/config/site";
import { DEFAULT_SOCIAL_IMAGE } from "@/lib/seo";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#162A24",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `${SITE_NAME} | Luxury Hotels & Resorts in India`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Discover 11 luxury hotels and resorts across India, from Jim Corbett and Rishikesh to Udaipur, Jaipur, Kasauli, Kasol, and Noida.",
  keywords: [
    "Choice2stayhotels",
    "luxury hotels India",
    "luxury resorts India",
    "Jim Corbett resorts",
    "Rishikesh resorts",
    "Udaipur palace hotels",
    "Jaipur heritage resorts",
    "destination weddings India",
    "corporate retreats India",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: SITE_ORIGIN,
    title: `${SITE_NAME} | Luxury Hotels & Resorts in India`,
    description:
      "Discover 11 luxury hotels and resorts across India, from Jim Corbett and Rishikesh to Udaipur, Jaipur, Kasauli, Kasol, and Noida.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Luxury Hotels & Resorts in India`,
    description:
      "Discover 11 luxury hotels and resorts across India, from Jim Corbett and Rishikesh to Udaipur, Jaipur, Kasauli, Kasol, and Noida.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-[100dvh] flex-col bg-[#FAF8F5] font-sans text-[#1A1A1A] antialiased">
        <MotionProvider>
          <Preloader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
          <BackToTop />
          <OfferModal />
        </MotionProvider>
      </body>
    </html>
  );
}
