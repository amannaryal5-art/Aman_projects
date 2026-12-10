import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Playfair_Display, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap"
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap"
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Aman Naryal | Full Stack Developer & Digital Marketing Manager",
  description:
    "Aman Naryal — Full Stack Developer & Digital Marketing Manager crafting scalable web products, brand strategy, and polished digital experiences."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#080808] text-[#F7FAD4]">
      <body className={`${dmSans.variable} ${playfair.variable} ${syne.variable} ${ibmPlexMono.variable} isolate font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
