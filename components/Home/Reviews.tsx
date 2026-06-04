"use client";

import { ReactGoogleReviews } from "react-google-reviews";
import "react-google-reviews/dist/index.css";

// 1. Create a free account at https://featurable.com
// 2. Add your Google Business Profile to a new widget
// 3. Copy the widget ID from Embed > API and replace the value below
const FEATURABLE_WIDGET_ID = "d1bf2944-a300-4648-8482-e0e259ea9d6e";

export default function Reviews() {
  return (
    <section className="container mx-auto px-0 sm:px-2 py-16 lg:py-24 border bg-white/50 rounded-md">
      <div className=" mx-auto mb-16 text-center">
        <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          What Our Guests Say
        </h2>
        <div className="w-16 h-1 bg-accent my-4 rounded mx-auto" />
      </div>
      <ReactGoogleReviews
        layout="carousel"
        featurableId={FEATURABLE_WIDGET_ID}
        theme="light"
        nameDisplay="firstNamesOnly"
        reviewVariant="card"
        hideEmptyReviews
        structuredData
        brandName="Hillside House"
        productName="Hillside House Holiday Rental"
        productDescription="Spacious holiday home in Elgol, Isle of Skye with stunning Cuillin views."
        carouselAutoplay
        carouselSpeed={5000}
        maxCharacters={200}
      />
    </section>
  );
}
