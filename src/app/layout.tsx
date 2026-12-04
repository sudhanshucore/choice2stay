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
  title: {
    default: "Choice2stayhotels | Curated Luxury Hotels & Resorts Across India",
    template: "%s | Choice2stayhotels",
  },
  description:
    "Discover Choice2stayhotels — an editorial collection of 11 curated luxury hotels, heritage palaces, forest lodges, and Himalayan retreats across Noida, Jim Corbett, Rishikesh, Kasauli, Kasol, Udaipur, and Kukas - Jaipur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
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
