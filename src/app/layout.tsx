import type { Metadata } from "next";
import { Bebas_Neue, Cormorant, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/lenis-provider";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Let's Hibachi, Private Hibachi Experience at Home",
    template: "%s | Let's Hibachi",
  },
  description:
    "Bring the sizzle to your backyard. Let's Hibachi delivers a live private hibachi chef experience for birthdays, corporate events, and celebrations across the US.",
  keywords: [
    "hibachi at home",
    "private hibachi chef",
    "mobile hibachi catering",
    "hibachi party",
    "backyard hibachi",
    "hibachi experience",
  ],
  openGraph: {
    title: "Let's Hibachi, Private Hibachi Experience at Home",
    description:
      "Live fire. Premium proteins. Unforgettable moments. Book your private hibachi experience today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable} ${cormorant.variable}`}>
      <body className="bg-dark-900 text-cream antialiased">
        <LenisProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
