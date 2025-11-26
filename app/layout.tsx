import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
