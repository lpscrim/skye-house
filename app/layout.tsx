import type { Metadata } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import "./globals.css";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import LenisScroll from "../components/Animations/LenisScroll";

import { getSiteUrl } from "./lib/siteUrl";
import { AIRBNB_URL, CONTACT_EMAIL, CONTACT_PHONE } from "./lib/site";


const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Google asks for at least 8, including a bedroom, a bathroom and a shared room.
const LISTING_PHOTOS = [
  "main1.avif",
  "livingroom_2.avif",
  "livingroom_3.avif",
  "dining_4.avif",
  "kitchen_1.avif",
  "bedroom2_4.avif",
  "bedroom1_4.avif",
  "bedroom3_3.avif",
  "bathroom_3.avif",
  "outside_2.avif",
  "outside_5.avif",
];

// These names come from Google's fixed list for vacation rentals.
const AMENITIES = [
  "kitchen",
  "microwave",
  "ovenStove",
  "patio",
  "petsAllowed",
  "tv",
  "washerDryer",
  "wifi",
];

export const metadata: Metadata = {
  title: {
    template: '%s | Hillside House',
    default: 'Hillside House | Self-Catering in Elgol, Isle of Skye',
  },
  description: "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and views to Rum. Book direct with the owners.",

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
    description: "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and views to Rum. Book direct with the owners.",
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
      '3-bedroom pet-friendly holiday property in Elgol with views to the island of Rum and self-catering comforts on the Isle of Skye.',
    images: ['/og.jpg'],
  },
  category: 'travel',
  applicationName: 'Hillside House',
  other: {
    'geo.region': 'GB-SCT',
    'geo.placename': 'Elgol, Isle of Skye',
    'geo.position': '57.155490;-6.088068',
    'ICBM': '57.155490, -6.088068',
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
    // Google needs this to stay the same for good, even if the name changes.
    identifier: "hillside-house-elgol",
    additionalType: "House",
    name: "Hillside House",
    description:
      "Hillside House is a 3-bedroom pet-friendly holiday rental in Elgol on the Isle of Skye, offering self-catering accommodation with views to the island of Rum and a peaceful Highland setting.",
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
      latitude: 57.15549,
      longitude: -6.088068,
    },
    image: LISTING_PHOTOS.map((photo) => `${siteUrl}/${photo}`),
    petsAllowed: true,
    checkinTime: "16:00:00",
    checkoutTime: "10:00:00",
    containsPlace: {
      "@type": "Accommodation",
      additionalType: "EntirePlace",
      occupancy: { "@type": "QuantitativeValue", value: 6 },
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 1,
      bed: [
        { "@type": "BedDetails", numberOfBeds: 2, typeOfBed: "King" },
        { "@type": "BedDetails", numberOfBeds: 2, typeOfBed: "Single" },
      ],
      amenityFeature: AMENITIES.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    },
    areaServed: "Isle of Skye, Elgol, Scottish Highlands",
    priceRange: "££",
    sameAs: [
      AIRBNB_URL,
    ],
  };

  return (
    <html lang="en" className="bg-foreground">
      <body
        className={`bg-foreground min-h-lvh overflow-x-hidden ${hankenGrotesk.variable} ${marcellus.variable} antialiased`}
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
