import Image from "next/image";
import Link from "next/link";
import ContactButton from "../Contact/ContactButton";
import Reviews from "./Reviews";
import { AIRBNB_URL } from "@/app/lib/site";

const WIDE_SIZES = "(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw";
const NARROW_SIZES = "(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw";
const HALF_SIZES = "(max-width: 768px) 100vw, 50vw";

const WIDE = "aspect-video md:col-span-2 md:aspect-auto";
const NARROW = "hidden aspect-3/4 md:flex";

const specs = [
  { label: "BEDROOMS", value: "3" },
  { label: "SLEEPS", value: "6" },
  { label: "LOCATION", value: "ISLE OF SKYE" },
  { label: "PETS", value: "DOG FRIENDLY" },
];

function Photo({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
  objectTop = false,
  overlay = true,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  objectTop?: boolean;
  overlay?: boolean;
}) {
  return (
    <div
      className={`bg-secondary/30 relative overflow-hidden rounded-sm ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={sizes}
        className={`h-full w-full object-cover${objectTop ? " object-top" : ""}`}
      />
      {overlay && (
        <div className="bg-background/5 absolute inset-0" aria-hidden="true" />
      )}
    </div>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="mb-16 w-full space-y-4 pt-12 lg:pt-24">
        <div>
          <div className="mx-auto flex flex-col items-center gap-y-12 py-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl">
                Self-catering holiday house in Elgol, Isle of Skye
              </h1>
              <p className="text-foreground mt-8 max-w-prose text-lg font-medium leading-relaxed xl:mt-14 xl:text-xl">
                Hillside House in Elgol offers a spacious holiday home with three
                bedrooms and a bathroom. The property is pet-friendly and includes a
                fully equipped kitchen, dining area, and comfortable living spaces.
                Guests can enjoy stunning views of the surrounding landscape,
                including the Isle of Skye&apos;s iconic Cuillin mountains and coastline.
                The house is ideal for families or groups seeking a peaceful retreat
                in a beautiful location. See{" "}
                <Link href="/rooms" className="underline underline-offset-4">
                  the bedrooms, kitchen and garden
                </Link>
                .
              </p>
            </div>
            <div className="w-full max-w-md space-y-4 my-auto">
              {specs.map(({ label, value }) => (
                <div
                  key={label}
                  className="border-border flex items-center justify-between border-b pb-3"
                >
                  <span className="text-foreground font-medium">{label}</span>
                  <span className="text-foreground font-medium">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="text-foreground font-medium">YEAR ROUND</span>
                <Link
                  href="/#book"
                  className="text-foreground h-auto p-0 font-medium underline-offset-4 hover:text-primary hover:underline"
                >
                  BOOK NOW
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Photo
            src="/livingroom_2.avif"
            alt="Window view from inside Hillside House"
            sizes={WIDE_SIZES}
            className={WIDE}
            priority
            objectTop
          />
          <Photo
            src="/window2.avif"
            alt="View across the Skye landscape from the house"
            sizes={NARROW_SIZES}
            className={NARROW}
            objectTop
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Photo
            src="/hall_1.avif"
            alt="Hallway inside Hillside House"
            sizes={NARROW_SIZES}
            className={NARROW}
          />
          <Photo
            src="/bedroom2_1.avif"
            alt="Bright bedroom at Hillside House"
            sizes={WIDE_SIZES}
            className={WIDE}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Photo
            src="/dining_4.avif"
            alt="Dining area inside Hillside House"
            sizes={WIDE_SIZES}
            className={WIDE}
          />
          <Photo
            src="/bedroom1_4.avif"
            alt="Additional bedroom at Hillside House"
            sizes={NARROW_SIZES}
            className="hidden aspect-video md:flex md:aspect-3/4"
          />
        </div>


        <div className="space-y-4 py-0 xl:py-16">
          <div className="grid grid-cols-1 gap-4 md:items-start md:justify-between xl:grid-cols-2">
            <div className="bg-foreground text-background mb-8 h-full max-w-3xl rounded-md sm:mx-auto md:mb-12">
              <h2 className="px-6 pt-11 pb-6 text-lg font-semibold tracking-wide sm:px-14 xl:text-xl">
                STAYING IN ELGOL
              </h2>
              <p className="px-8 pb-10 text-lg font-medium leading-relaxed sm:px-18 xl:text-xl">
                Elgol is one of the most beautiful locations on the Isle of Skye,
                known for its dramatic coastal scenery, close proximity to the
                Cuillin mountain range, and peaceful Highland atmosphere. It is a
                popular base for visitors looking for a Skye holiday rental near
                hiking routes, boat trips, and unforgettable views across the
                Atlantic coastline. Read more about{" "}
                <Link href="/rooms#elgol" className="underline underline-offset-4">
                  walks and boat trips from Elgol
                </Link>
                .
              </p>
            </div>
            <Photo
              src="/skye_1.avif"
              alt="Scenic view of the Isle of Skye near Elgol"
              sizes={HALF_SIZES}
              className="mx-auto h-full w-full aspect-video justify-center"
              overlay={false}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Photo
              src="/exterior1.avif"
              alt="Exterior view of Hillside House"
              sizes={HALF_SIZES}
              className="aspect-video"
            />
            <Photo
              src="/coo.avif"
              alt="Highland cow near Hillside House"
              sizes={HALF_SIZES}
              className="aspect-video"
            />
          </div>
        </div>
      </section>

      <Reviews />

      <section id="book" className="w-full">
        <div className="mx-auto my-16 max-w-3xl space-y-4 rounded-md border bg-white/50 px-4 py-10 lg:my-32">
          <h2 className="text-foreground px-4 pb-2 text-lg font-semibold tracking-wide xl:text-xl">
            BOOK DIRECT
          </h2>
          <p className="text-foreground px-6 text-lg font-medium leading-relaxed xl:text-xl">
            Hillside House is available to rent throughout the year, and we look
            forward to welcoming you in the near future. If you have any questions
            or wish to book Hillside House directly, please get in touch below.
          </p>
          <div className="mx-auto mt-6 flex w-full justify-center">
            <ContactButton
              aria="Book Hillside House"
              className="text-accent bg-foreground my-6 rounded-sm px-6 py-3 font-semibold transition-all duration-500"
            >
              BOOK NOW
            </ContactButton>
          </div>
          <p className="text-foreground/60 px-6 text-center text-sm">
            To book instantly, you can also find us on{" "}
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-foreground"
              aria-label="Book Hillside House on Airbnb"
            >
              Airbnb
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
