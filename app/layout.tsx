import type { Metadata } from "next";
import { Karla, Noto_Sans_Gothic, Roboto, Anek_Devanagari, Josefin_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import LenisScroll from "../components/Animations/LenisScroll";


const notoSans = Noto_Sans_Gothic({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400"],
  display: 'swap',
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: 'swap',
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: 'swap',
});

const anekDevanagari = Anek_Devanagari({
  variable: "--font-anek-devanagari",
  subsets: ["latin"],
  weight: ["200", "400", "600"],
  display: 'block',
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Hillside House",
  description: "HillSide House Rental property in Elgol, Skye, Scotland.",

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
    url: 'https://hillside-house.co.uk', /* Update to actual URL */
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
    <html lang="en">
      <head>
        <meta name="description" content="HillSide House Rental property in Elgol, Skye, Scotland." />
      </head>
      <body
        className={` min-h-lvh overflow-x-hidden ${josefinSans.variable} ${anekDevanagari.variable} ${notoSans.variable} ${roboto.variable} ${karla.variable} antialiased`}
      >
        <LenisScroll />
        <Header />
        {children}
        <Footer />
      </body>
      
    </html>
  );
}
