import type { Metadata } from "next";
import { Inter, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adams Health Cares",
  description:
    "Modern outpatient clinics, diagnostic laboratories, dental offices, and pharmacy dispensaries powered by proprietary health technology.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable} ${plexMono.variable}`}>
      <body className="antialiased relative min-h-screen bg-paper">
        {/* GLOBAL NOISE OVERLAY: 3% opacity ensures it is felt, not seen */}
        <div 
          className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03]" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` 
          }} 
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}