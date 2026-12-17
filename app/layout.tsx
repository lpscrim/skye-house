import type { Metadata } from "next";
import { Karla, Josefin_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import LenisScroll from "../components/Animations/LenisScroll";

import { getSiteUrl } from "./lib/siteUrl";
import { AIRBNB_URL, CONTACT_EMAIL, CONTACT_PHONE } from "./lib/site";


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
    default: 'Hillside House | Self-Catering in Elgol, Isle of Skye',
  },
  description: "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and Cuillin views. Book direct with the owners.",

  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },

  keywords: ['Isle of Skye', 'Elgol', 'Hillside House', 'holiday rental', 'self-catering', 'pet friendly', 'Scottish Highlands'],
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
    title: 'Hillside House | Self-Catering in Elgol, Isle of Skye',
    description: "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and Cuillin views. Book direct with the owners.",
    url: "/",
    siteName: 'Hillside House',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Interior of Hillside House living room, Elgol, Isle of Skye',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isle of Skye Holiday Rental | Hillside House, Elgol',
    description:
      '3-bedroom pet-friendly holiday property in Elgol with Cuillin views and self-catering comforts on the Isle of Skye.',
    images: ['/og.jpg'],
  },
  category: 'travel',
  applicationName: 'Hillside House',
  other: {
    'geo.region': 'GB-SCT',
    'geo.placename': 'Elgol, Isle of Skye',
    'geo.position': '57.1492;-6.1014',
    'ICBM': '57.1492, -6.1014',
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
    "@type": ["VacationRental", "LodgingBusiness"],
    name: "Hillside House",
    description:
      "Hillside House is a 3-bedroom pet-friendly holiday rental in Elgol on the Isle of Skye, offering self-catering accommodation with Cuillin views and a peaceful Highland setting.",
    url: siteUrl,
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Elgol",
      addressRegion: "Isle of Skye",
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      // Elgol village centre; replace with the exact house location.
      latitude: "57.1492",
      longitude: "-6.1014",
    },
    image: `${siteUrl}/main1.avif`,
    numberOfRooms: 3,
    accommodates: 6,
    petsAllowed: true,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Washing machine", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dishwasher", value: true },
      { "@type": "LocationFeatureSpecification", name: "Off-road parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dog friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Self-catering kitchen", value: true },
      { "@type": "LocationFeatureSpecification", name: "Scenic mountain views", value: true },
    ],
    areaServed: "Isle of Skye, Elgol, Scottish Highlands",
    priceRange: "££",
    sameAs: [
      AIRBNB_URL,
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
