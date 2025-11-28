import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="container mx-auto space-y-8 px-4 py-12 ">
      <div className="pb-8 md:pb-12">
        <div className="flex flex-col gap-y-12 items-center mx-auto lg:flex-row lg:items-start lg:justify-between ">
          <div className="flex-1 px-6">
            <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              A Cosy Getaway in Skye
            </h1>
            <p className="text-muted-foreground mt-8 mx-auto max-w-xl text-lg font-medium leading-relaxed ">
              Hillside House is a modern architectural masterpiece nestled in the heart of nature.
              Designed to blend seamlessly with its surroundings, Hillside House offers breathtaking views,
              luxurious amenities, and sustainable living solutions. Whether you`re seeking a tranquil retreat
              or an adventurous getaway, Hillside House provides the perfect setting for unforgettable experiences.
            </p>
          </div>
          <div className="w-full max-w-md space-y-4 px-6">
            <div className="border-border flex items-center justify-between border-b pb-3">
              <span className="text-muted-foreground font-medium">BEDROOMS</span>
              <span className="text-foreground font-medium">3</span>
            </div>
            <div className="border-border flex items-center justify-between border-b pb-3">
              <span className="text-muted-foreground font-medium">SLEEPS</span>
              <span className="text-foreground font-medium">6</span>
            </div>
            <div className="border-border flex items-center justify-between border-b pb-3">
              <span className="text-muted-foreground font-medium">LOCATION</span>
              <span className="text-foreground font-medium">ISLE OF SKYE</span>
            </div>
            <div className="border-border flex items-center justify-between border-b pb-3">
              <span className="text-muted-foreground font-medium">REMOTE</span>
              <span className="text-foreground font-medium">DOG FRIENDLY</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground font-medium">YEAR ROUND</span>
              <Link href="/book" className="underline-offset-4 hover:underline text-foreground hover:text-primary font-medium p-0 h-auto">
                VIEW DETAILS
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-lg">
          <Image
            src="/exterior1.svg"
            alt=""
            fill
            className="h-full w-full object-cover"
          />
          <div className="bg-background/5 absolute inset-0"></div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-lg">
            <Image
            src="/window2.svg"
            alt=""
            fill
            className="h-full w-full object-cover"
          />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-lg">
            <Image
            src="/window.webp"
            alt=""
            fill
            className="h-full w-full object-cover"
          />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
        </div>
      </div>
      <div className="py-12 md:py-16">
        <div className="flex flex-col gap-y-8 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-foreground text-lg font-semibold tracking-wide">
              DESIGN VISION
            </h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-lg font-medium leading-relaxed">
              Skye House emerges from a deep exploration of harmony between architecture and landscape.
              Through careful design and sustainable materials, it captures the essence of modern living
              while honoring the natural beauty of its surroundings. The home invites guests to experience
              tranquility, inspiration, and a renewed connection with nature.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}