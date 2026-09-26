import type { Metadata } from "next";
import Hero from "@/components/Home/Hero";
import About from "@/components/Home/About";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Isle of Skye Holiday Rental in Elgol",
  description:
    "Book Hillside House, a 3-bedroom pet-friendly holiday rental in Elgol on the Isle of Skye, with self-catering facilities, Cuillin views, and a peaceful Highland escape.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Isle of Skye Holiday Rental in Elgol | Hillside House",
    description:
      "3-bedroom pet-friendly self-catering holiday home in Elgol, Isle of Skye with stunning Cuillin views and family-friendly accommodation.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex w-lvw font-sans">
      <main className="flex min-h-lvh w-full flex-col items-center justify-between px-4 lg:px-16 ">
        <Hero />
        <About />
      </main>
    </div>
  );
}
