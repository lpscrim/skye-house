import Image from "next/image";
import Link from "next/link";
import ContactButton from "../Contact/ContactButton";
import Reviews from "./Reviews";

export default function About() {
  return (
    <>
      <section id="about" className="container mx-auto mb-16 space-y-4 px-0 pt-12 lg:pt-24">
        <div>
          <div className="mx-auto flex flex-col items-center gap-y-12 py-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1 px-6">
              <h2 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl">
                3-Bedroom Isle of Skye Holiday Rental in Elgol
              </h2>
              <p className="text-foreground mt-8 mx-auto max-w-4xl text-lg font-medium leading-relaxed xl:mt-14 xl:text-xl">
                Hillside House is a 3-bedroom self-catering holiday rental property
                in Elgol on the Isle of Skye, designed for families, couples, and
                groups who want a comfortable base for exploring Scotland&apos;s
                Highlands. The property is pet-friendly and includes a fully equipped
                kitchen, dining area, and welcoming living spaces, with stunning
                Cuillin mountain views and easy access to beaches, walking trails,
                wildlife, and some of the most scenic locations on Skye.
              </p>
            </div>
            <div className="w-full max-w-md space-y-4 my-auto px-6">
              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-foreground font-medium">BEDROOMS</span>
                <span className="text-foreground font-medium">3</span>
              </div>
              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-foreground font-medium">SLEEPS</span>
                <span className="text-foreground font-medium">6</span>
              </div>
              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-foreground font-medium">LOCATION</span>
                <span className="text-foreground font-medium">ISLE OF SKYE</span>
              </div>
              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-foreground font-medium">REMOTE</span>
                <span className="text-foreground font-medium">DOG FRIENDLY</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground font-medium">YEAR ROUND</span>
                <Link
                  href="/#book"
                  className="text-foreground h-auto p-0 font-medium underline-offset-4 hover:text-primary hover:underline"
                >
                  VIEW DETAILS
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-sm md:col-span-2 md:aspect-auto">
              <Image
                src="/livingroom_2.avif"
                alt="Window view from inside Hillside House"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                className="h-full w-full object-cover object-top"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
            <div className="bg-secondary/30 relative hidden aspect-3/4 overflow-hidden rounded-sm md:flex">
              <Image
                src="/window2.avif"
                alt="View across the Skye landscape from the house"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                className="h-full w-full object-cover object-top"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="bg-secondary/30 relative hidden aspect-3/4 overflow-hidden rounded-sm md:flex">
              <Image
                src="/hall_1.avif"
                alt="Hallway inside Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                className="h-full w-full object-cover"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
            <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-sm md:col-span-2 md:aspect-auto">
              <Image
                src="/bedroom2_1.avif"
                alt="Bright bedroom at Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                className="h-full w-full object-cover"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-sm md:col-span-2 md:aspect-auto">
              <Image
                src="/dining_4.avif"
                alt="Dining area inside Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                className="h-full w-full object-cover"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
            <div className="bg-secondary/30 relative hidden aspect-video overflow-hidden rounded-sm md:flex md:aspect-3/4">
              <Image
                src="/bedroom1_4.avif"
                alt="Additional bedroom at Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                className="h-full w-full object-cover"
              />
              <div className="bg-background/5 absolute inset-0"></div>
            </div>
          </div>
        </div>

        <div className="space-y-4 py-0 xl:py-16">
          <div className="grid grid-cols-1 gap-4 md:items-start md:justify-between xl:grid-cols-2">
            <div className="bg-foreground text-background mb-8 h-full max-w-4xl rounded-md sm:mx-auto md:mb-12">
              <h3 className="px-6 pt-11 pb-6 text-lg font-semibold tracking-wide sm:px-14 xl:text-xl">
                LOCATION
              </h3>
              <p className="px-8 pb-10 text-lg font-medium leading-relaxed sm:px-18 xl:text-xl">
                Elgol is one of the most beautiful locations on the Isle of Skye,
                known for its dramatic coastal scenery, close proximity to the
                Cuillin mountain range, and peaceful Highland atmosphere. It is a
                popular base for visitors looking for a Skye holiday rental near
                hiking routes, boat trips, and unforgettable views across the
                Atlantic coastline.
              </p>
            </div>
            <div className="bg-secondary/30 relative mx-auto h-full w-full aspect-video justify-center overflow-hidden rounded-sm">
              <Image
                src="/skye_1.avif"
                alt="Scenic view of the Isle of Skye near Elgol"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-sm">
                <Image
                  src="/exterior1.avif"
                  alt="Exterior view of Hillside House"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
                <div className="bg-background/5 absolute inset-0"></div>
              </div>
              <div className="bg-secondary/30 relative aspect-video overflow-hidden rounded-sm">
                <Image
                  src="/coo.avif"
                  alt="Highland cow near Hillside House"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
                <div className="bg-background/5 absolute inset-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section id="book" className="container mx-auto px-4 sm:px-2">
        <div className="mx-auto my-16 max-w-3xl space-y-4 rounded-md border bg-white/50 px-4 py-10 lg:my-32">
          <h2 className="text-foreground px-4 pb-2 text-lg font-semibold tracking-wide xl:text-xl">
            BOOKING
          </h2>
          <p className="text-foreground px-6 text-lg font-medium leading-relaxed xl:text-xl">
            Hillside House is available to rent throughout the year, and we look
            forward to welcoming you in the near future. If you have any questions
            or wish to book Hillside House directly, please get in touch below.
          </p>
          <div className="mx-auto mt-6 flex w-full justify-center">
            <ContactButton
              aria="Book Hillside House"
              aria-label="Book Hillside House"
              className="text-accent bg-foreground my-6 rounded-sm px-6 py-3 font-semibold transition-all duration-500"
            >
              BOOK NOW
            </ContactButton>
          </div>
          <p className="text-foreground/60 px-6 text-center text-sm">
            To secure immediately you can visit us at{" "}
            <Link
              href="https://www.airbnb.com/rooms/903675085739112721"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-foreground"
              aria-label="Book Hillside House on Airbnb"
            >
              Airbnb
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
