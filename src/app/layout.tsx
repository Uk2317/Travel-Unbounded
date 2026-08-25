import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default:
      "Travel Unbounded | India's Most Trusted Experiential Travel Experts",
    template: "%s | Travel Unbounded",
  },
  description:
    "Travel Unbounded designs experiential trips that blend comfort, culture, and raw nature. From India to Africa, we build journeys around the people taking them.",
  keywords: [
    "travel",
    "experiential travel",
    "India travel",
    "Kerala",
    "Ladakh",
    "Kenya safari",
    "Vietnam",
    "custom itineraries",
  ],
  authors: [{ name: "Travel Unbounded" }],
  creator: "Travel Unbounded",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Travel Unbounded",
    title: "Travel Unbounded | Experiential Travel Experts",
    description:
      "Journeys built around people, culture and unforgettable experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-emerald-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
