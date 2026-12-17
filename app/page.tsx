import type { Metadata } from "next";
import Hero from "@/components/Home/Hero";
import About from "@/components/Home/About";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: { absolute: "Hillside House | Self-Catering in Elgol, Isle of Skye" },
  description:
    "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and Cuillin views. Book direct with the owners.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hillside House | Self-Catering in Elgol, Isle of Skye",
    description:
      "Self-catering holiday house in Elgol, Isle of Skye. Sleeps 6 in 3 bedrooms, dogs welcome, enclosed garden and Cuillin views. Book direct with the owners.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Interior of Hillside House living room, Elgol, Isle of Skye",
      },
    ],
  },
};

export default function Home() {
  return (
    <div className="flex w-lvw font-sans">
      <main className="page-gutter flex min-h-lvh w-full flex-col items-center justify-between">
        <Hero />
        <About />
      </main>
    </div>
  );
}
