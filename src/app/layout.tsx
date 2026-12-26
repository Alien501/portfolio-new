import type { Metadata } from "next";
import { Bangers, Bricolage_Grotesque, Caveat, Comic_Neue, Geist, Geist_Mono, Outfit, Press_Start_2P, Silkscreen, VT323 } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const ui = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600"],
});

// Only used in pixel and cartoon mode, so they are not downloaded until then
const pixelDisplay = Press_Start_2P({
  variable: "--font-pixel-display",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const pixelUi = Silkscreen({
  variable: "--font-pixel-ui",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const pixelHand = VT323({
  variable: "--font-pixel-hand",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const cartoonDisplay = Bangers({
  variable: "--font-cartoon-display",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const cartoonUi = Comic_Neue({
  variable: "--font-cartoon-ui",
  subsets: ["latin"],
  weight: "700",
  preload: false,
});

const title = "Vignesh | Alien501";
const description =
  "Software development engineer at Assetplus. Half hooman, half alien. Mostly asleep.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alien501.in"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Alien501",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${ui.variable} ${hand.variable} ${pixelDisplay.variable} ${pixelUi.variable} ${pixelHand.variable} ${cartoonDisplay.variable} ${cartoonUi.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
