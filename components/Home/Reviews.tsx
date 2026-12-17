"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const ReviewsCarousel = dynamic(() => import("./ReviewsCarousel"), {
  ssr: false,
});

export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full px-0 sm:px-2 py-16 lg:py-24 border bg-white/50 rounded-md">
      <div className=" mx-auto mb-16 text-center">
        <h2 className="text-foreground text-3xl md:text-4xl lg:text-5xl">
          What Our Guests Say
        </h2>
        <div className="w-16 h-1 bg-accent my-4 rounded mx-auto" />
      </div>
      {/* The carousel is heavy, so it only loads as the section nears the screen. */}
      <div ref={ref} className="min-h-[406px] md:min-h-[334px]">
        {isNear && <ReviewsCarousel />}
      </div>
    </section>
  );
}
