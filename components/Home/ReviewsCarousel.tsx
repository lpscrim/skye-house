"use client";

import { ReactGoogleReviews } from "react-google-reviews";
import "react-google-reviews/dist/index.css";

// 1. Create a free account at https://featurable.com
// 2. Add your Google Business Profile to a new widget
// 3. Copy the widget ID from Embed > API and replace the value below
const FEATURABLE_WIDGET_ID = "d1bf2944-a300-4648-8482-e0e259ea9d6e";

export default function ReviewsCarousel() {
  return (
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
      productDescription="Spacious holiday home in Elgol, Isle of Skye with views to the island of Rum."
      carouselAutoplay
      carouselSpeed={5000}
      maxCharacters={200}
    />
  );
}
