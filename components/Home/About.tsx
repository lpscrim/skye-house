import Image from "next/image";
import Link from "next/link";
import Button from "../UI/Button";
import ContactButton from "../Contact/ContactButton";

export default function About() {
  return (
    <section id="about" className="container mx-auto space-y-4 px-0 sm:px-2 pt-12 lg:pt-24">
      <div className="pb-8 md:pb-12">
        <div className="flex flex-col gap-y-12 items-center mx-auto lg:flex-row lg:items-start lg:justify-between py-8">
          <div className="flex-1 px-6 ">
            <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl">
              Cosy House on Skye
            </h1>
            <p className="text-foreground mt-8 xl:mt-14 mx-auto max-w-4xl text-lg xl:text-xl font-medium leading-relaxed ">
              Hillside House in Elgol offers a spacious holiday home with three
              bedrooms and a bathroom. The property is pet-friendly and includes a
              fully equipped kitchen, dining area, and comfortable living spaces.
              Guests can enjoy stunning views of the surrounding landscape,
              including the Isle of Skye`s iconic Cuillin mountains and coastline.
              The house is ideal for families or groups seeking a peaceful retreat
              in a beautiful location.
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
                href="/book"
                className="underline-offset-4 hover:underline text-foreground hover:text-primary font-medium p-0 h-auto"
              >
                VIEW DETAILS
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="md:col-span-2 bg-secondary/30 relative aspect-video md:aspect-auto overflow-hidden rounded-sm">
            <Image
              src="/window2.svg"
              alt="Window view in Hillside House"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="h-full w-full object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="hidden md:flex bg-secondary/30 relative aspect-3/4 overflow-hidden rounded-sm">
            <Image
              src="/window.webp"
              alt="Window view in Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="h-full w-full object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className=" hidden md:flex bg-secondary/30 relative aspect-3/4 overflow-hidden rounded-sm">
            <Image
              src="/hall_1.avif"
              alt="Hallway in Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="h-full w-full object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="md:col-span-2 bg-secondary/30 relative aspect-video md:aspect-auto overflow-hidden rounded-sm">
            <Image
              src="/bedroom2_1.avif"
              alt="Bedroom in Hillside House"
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
          <div className="md:col-span-2 bg-secondary/30 aspect-video md:aspect-auto relative overflow-hidden rounded-sm">
            <Image
              src="/dining_4.avif"
              alt="Dining area in Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="h-full w-full object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="hidden md:flex bg-secondary/30 relative aspect-video md:aspect-3/4 overflow-hidden rounded-sm">
            <Image
              src="/bedroom1_4.avif"
              alt="Bedroom view in Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="h-full w-full object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
        </div>
      </div>
      <div className="py-0 xl:py-16 space-y-4">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 md:items-start md:justify-between">
          <div className="max-w-4xl sm:mx-auto bg-foreground text-background rounded-md mb-8 md:mb-12 h-full ">
            <h2 className=" text-lg xl:text-xl pt-11 pb-6 px-6 sm:px-14 font-semibold tracking-wide">
              LOCATION
            </h2>
            <p className=" text-lg xl:text-xl font-medium leading-relaxed px-8 sm:px-18 pb-10">
              Elgol is a charming village on the Isle of Skye, known for its
              stunning coastal views and proximity to the Cuillin mountain range.
              It offers a tranquil setting with opportunities for hiking, wildlife
              watching, and exploring nearby attractions such as Loch Coruisk and
              Skye Boat Trips.
            </p>
          </div>
          <div className="w-full bg-secondary/30 relative justify-center mx-auto aspect-video overflow-hidden rounded-sm h-full">
            <Image
              src="/skye_1.avif"
              alt="Scenic view of the Isle of Skye"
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
                src="/exterior1.svg"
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
                src="/coo.jpg"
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
        <div id="book" className="max-w-3xl sm:mx-auto border px-4 py-10 rounded-md mt-16 space-y-4">
          <h2 className="text-foreground text-lg xl:text-xl pb-2 px-4 font-semibold tracking-wide">
            BOOKING
          </h2>
          <p className="text-foreground text-lg xl:text-xl font-medium leading-relaxed px-6 ">
            Hillside House is available to rent throughout the year, and we look
            forward to welcoming you in the near future. If you have any
            questions or wish to book Hillside House directly, please get in touch below.
          </p>
          <div className="w-full flex mx-auto mt-6 justify-center">
            <ContactButton aria="Contact" aria-label="Contact"
              className="text-accent font-semibold bg-foreground rounded-sm px-6 my-6 py-3 transition-all duration-500"
            >
              BOOK NOW
            </ContactButton>
          </div>
          <p className="text-foreground/60 text-sm text-center px-6">
            To secure immediately you can visit us at {" "}
            <Link 
              href="https://www.airbnb.com/rooms/903675085739112721"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              Airbnb
            </Link>
          </p>
        </div>
        
      </div>
    </section>
  );
}
