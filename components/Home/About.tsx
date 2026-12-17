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

const details = [
  {
    heading: "Room for six",
    body: [
      "There are two bedrooms with king-size beds and a twin with two full-size singles, so the house works for a family, two couples or a group of friends. The twin is next door to the bathroom, which has a bath with a shower over it. Bed linen is provided.",
      "In the living room there is seating for everyone, a TV, a PlayStation, and a selection of books and games for wet afternoons. There is WiFi too.",
    ],
  },
  {
    heading: "Cooking and eating in",
    body: [
      "The kitchen has an induction hob, electric cooker, microwave, fridge/freezer and dishwasher, and there is a large dining table to eat at. A washing machine and dryer are there for muddy walking clothes.",
      "On a good day you can eat outside. The patio has garden furniture, and there is a bistro in the village for a night off from cooking.",
    ],
  },
  {
    heading: "Bring the dog",
    body: [
      "You can bring up to two dogs at no extra charge, and the garden behind the house is enclosed. Elgol is crofting country with livestock and wildlife close by, so we recommend keeping dogs on a lead when you are out.",
    ],
  },
  {
    heading: "Arriving and leaving",
    body: [
      "Check-in is from 4pm and check-out is by 10am. If you would like to arrive earlier or leave later, ask us first. When we can do it, there is no extra charge.",
      "There is off-road parking for two cars at the front of the house.",
    ],
  },
];

function Photo({
  src,
  alt,
  sizes,
  className = "",
  objectTop = false,
  overlay = true,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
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
        loading="lazy"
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
              <h1 className="text-foreground text-4xl md:text-5xl xl:text-6xl">
                Self-catering holiday house in Elgol, Isle of Skye
              </h1>
              <p className="text-foreground mt-8 max-w-prose text-lg leading-relaxed xl:mt-14 xl:text-xl">
                Hillside House is a self-catering holiday house in Elgol, on the
                Isle of Skye. It sleeps six in three bedrooms, dogs are welcome,
                and the enclosed garden looks across the sea to the island of Rum. The
                house has had a modern renovation, with a well-equipped kitchen
                and plenty of room to sit down together after a day outside. See{" "}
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
            objectTop
          />
          <Photo
            src="/window2.avif"
            alt="View from the living room window to the island of Rum"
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

        <div className="grid grid-cols-1 gap-12 pb-16 lg:gap-16 lg:pb-20 xl:grid-cols-3 xl:py-24">
          <Photo
            src="/outside_2.avif"
            alt="Patio and garden at Hillside House, looking over open country to the island of Rum"
            sizes="(max-width: 1280px) 100vw, 33vw"
            className="aspect-video lg:aspect-21/9 xl:aspect-auto"
          />
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:gap-x-16 xl:col-span-2 xl:gap-y-16">
            {details.map(({ heading, body }) => (
              <div key={heading}>
                <h2 className="text-foreground pb-5 text-2xl xl:pb-6 xl:text-3xl">
                  {heading}
                </h2>
                <div className="text-foreground max-w-prose space-y-5 text-lg leading-relaxed text-pretty">
                  {body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 py-0 xl:pb-16">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="bg-foreground text-background flex flex-col justify-center rounded-sm px-6 py-10 sm:px-14 xl:py-14">
              <h2 className="pb-5 text-2xl xl:pb-6 xl:text-3xl">
                Staying in Elgol
              </h2>
              <p className="max-w-prose text-lg leading-relaxed text-pretty xl:text-xl">
                Elgol is a small village at the end of the road from Broadford,
                and the harbour looks across the water to the Cuillin mountains. Boats
                leave from the harbour for Loch Coruisk and the surrounding
                islands, and there are plenty of walks nearby. It is a quiet
                base for a week on Skye. Read more about{" "}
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
        <div className="mx-auto my-16 max-w-3xl space-y-4 rounded-md border bg-white/50 py-10 sm:px-4 lg:my-32">
          <h2 className="text-foreground px-6 pb-1 text-2xl xl:pb-2 xl:text-3xl">
            Book direct
          </h2>
          <p className="text-foreground px-6 text-lg leading-relaxed text-pretty xl:text-xl">
            Hillside House is available all year round. To book direct, send us
            your dates, how many of you are coming and whether you are bringing a
            dog, and we will get back to you. Questions about the house or the
            area are welcome too.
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
