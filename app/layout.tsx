import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Loader } from "@/components/providers/Loader";
import { ScrollProgress } from "@/components/providers/ScrollProgress";
import { Cursor } from "@/components/providers/Cursor";
import { PageTransition } from "@/components/providers/PageTransition";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sunday Pure — Pure Holidays | Private Atelier of Curated Travel",
    template: "%s · Sunday Pure",
  },
  description:
    "Sunday Pure is a private atelier of curated, cinematic journeys for the discerning traveler. Bespoke itineraries crafted with tactile precision since 2010.",
  metadataBase: new URL("https://sundaypure.com"),
  openGraph: {
    title: "Sunday Pure — Pure Holidays",
    description:
      "Curated silence, purely yours. Private, bespoke travel since 2010.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${sans.variable}`}
    >
      <body className="bg-bone-50 text-ink antialiased">
        <Loader />
        <Cursor />
        <ScrollProgress />
        <SmoothScroll>
          <Navigation />
          <PageTransition>
            <main className="relative overflow-hidden">{children}</main>
            <Footer />
          </PageTransition>
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
