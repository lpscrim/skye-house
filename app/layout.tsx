import type { Metadata } from "next";
import { Karla, Josefin_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import LenisScroll from "../components/Animations/LenisScroll";

import { getSiteUrl } from "./lib/siteUrl";


const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: 'swap',
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: 'swap',
});

const jost = localFont({
  src: '../public/font/Jost/static/Jost-Regular.ttf',
  variable: '--font-jost',
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Hillside House",
  description: "HillSide House Rental property in Elgol, Skye, Scotland.",

  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },

  keywords: 'B and B, BnB, Bed and Breakfast, Skye, Isle of Skye, Elgol, Hillside House, Holiday Rental, Vacation Rental, Scottish Highlands, Cozy Accommodation, Scenic Views, Outdoor Activities, Hiking, Fishing, Nature Retreat, Family Friendly, Pet Friendly, Self-Catering, Traditional Scottish Experience',
  authors: [
    { name: 'Hillside House' },
    { name: 'Lewis Scrimgeour', url: 'https://lewisscrimgeour.com' }
  ],
  creator: 'Lewis Scrimgeour',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: 'Hillside House',
    description: 'HillSide House Rental property in Elgol, Skye, Scotland.',
    url: "/",
    siteName: 'Hillside House',
    locale: 'en_GB',
    type: 'website',
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-foreground">
      <body
        className={`bg-foreground min-h-lvh overflow-x-hidden ${josefinSans.variable} ${karla.variable} ${jost.variable} antialiased`}
      >
        <LenisScroll />
        <Header />
        {children}
        <Footer />
      </body>
      
    </html>
  );
}
