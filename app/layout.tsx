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
  title: {
    template: '%s | Hillside House',
    default: 'Hillside House — Holiday Rental in Elgol, Isle of Skye',
  },
  description: "Hillside House is a spacious holiday home in Elgol, Isle of Skye, with three bedrooms, stunning Cuillin views, and a pet-friendly, self-catering setup.",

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
    title: 'Hillside House — Holiday Rental in Elgol, Isle of Skye',
    description: "Hillside House is a spacious holiday home in Elgol, Isle of Skye, with three bedrooms, stunning Cuillin views, and a pet-friendly, self-catering setup.",
    url: "/",
    siteName: 'Hillside House',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/main1.avif',
        width: 1920,
        height: 1080,
        alt: 'Interior of Hillside House living room, Elgol, Isle of Skye',
      },
    ],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Hillside House",
    description: "Hillside House is a spacious holiday home in Elgol, Isle of Skye, with three bedrooms, stunning Cuillin views, and a pet-friendly, self-catering setup.",
    url: siteUrl,
    telephone: "+447934023720",
    email: "hillsidehouse.elgol@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Elgol",
      addressRegion: "Isle of Skye",
      addressCountry: "GB",
    },
    image: `${siteUrl}/main1.avif`,
    numberOfRooms: 3,
    petsAllowed: true,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Washing machine", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dishwasher", value: true },
      { "@type": "LocationFeatureSpecification", name: "Off-road parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dog friendly", value: true },
    ],
  };

  return (
    <html lang="en" className="bg-foreground">
      <body
        className={`bg-foreground min-h-lvh overflow-x-hidden ${josefinSans.variable} ${karla.variable} ${jost.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisScroll />
        <Header />
        {children}
        <Footer />
      </body>
      
    </html>
  );
}
