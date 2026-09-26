import type { Metadata } from "next";
import Image from "next/image";
import { getSiteUrl } from "../lib/siteUrl";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Isle of Skye Holiday Rental Rooms & Features",
  description:
    "Explore the 3-bedroom pet-friendly holiday rental property in Elgol, Isle of Skye, with a spacious living room, fully equipped kitchen, and scenic Highland views.",
  alternates: {
    canonical: "/rooms",
  },
  openGraph: {
    title: "Rooms & Features at Hillside House, Elgol, Isle of Skye",
    description:
      "Explore the 3-bedroom pet-friendly holiday rental property in Elgol, Isle of Skye, with a spacious living room, fully equipped kitchen, and scenic Highland views.",
    url: "/rooms",
    type: "website",
    images: [
      {
        url: '/livingroom_2.avif',
        width: 1600,
        height: 900,
        alt: 'Comfortable living room at Hillside House, Elgol, Isle of Skye',
      },
    ],
  },
};

export default function Rooms() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Rooms & Features", item: `${siteUrl}/rooms` },
    ],
  };

  return (
    <section
      id="rooms"
      className="container mx-auto space-y-16 px-2 py-16 lg:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="text-center max-w-4xl mx-auto space-y-4 pt-18 pb-8 border-b border-foreground/20">
        <div className="px-4 ">
          <h1 className="text-foreground underline text-4xl underlined font-bold tracking-tight md:text-5xl lg:text-6xl pb-8">
            Rooms & Features
          </h1>
          <p className="px-4 py-6 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
            Hillside House in Elgol offers a spacious holiday home with three
            bedrooms and a bathroom. The property is pet-friendly and includes a
            fully equipped kitchen, dining area, and comfortable living spaces.
          </p>
        </div>
      </div>
      <div className="space-y-4 pt-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-6 py-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Living Room
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The spacious living room is the perfect place to relax after a day
              exploring the Isle of Skye. With comfortable seating for all
              guests, a wall-mounted TV, and a selection of books and games, the
              living room is ideal for unwinding and spending quality time
              together. The large windows allow plenty of natural light to fill
              the room and offer stunning views of the surrounding landscape.
              <br />
              Meals for the whole family can be enjoyed at the large dining
              table, which comfortably seats 4–6 guests.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-4/3 bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_2.avif"
                alt="Comfortable living room with seating and TV at Hillside House"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 496px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_3.avif"
              alt="Spacious living area at Hillside House, Elgol"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/dining_4.avif"
              alt="Dining area with natural light at Hillside House"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
            />
            <div className="bg-background/15 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row-reverse lg:items-start lg:justify-between ">
          <div className="px-4 py-2 mx-auto">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Kitchen
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The large, bright, and well-equipped kitchen has everything you
              will need to enjoy a self-catering holiday in Skye, including a
              fridge/freezer, an electric cooker, an induction hob, and a
              microwave. A washing machine is also fitted, and a dryer can be
              found with other cleaning essentials in the hallway cupboard near
              the front door.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-4/3 bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/kitchen_1.avif"
                alt="Fully equipped kitchen at Hillside House, Elgol"
                fill
                sizes="(max-width: 1024px) 100vw, 496px"
                className="object-cover"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/kitchen_2.avif"
              alt="Kitchen with induction hob and appliances at Hillside House"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/kitchen_3.avif"
              alt="Bright kitchen interior at Hillside House, Elgol"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-4 py-2 mx-auto">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Master Bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Master Bedroom is the largest of the three bedrooms, featuring
              a comfortable king-size bed, a large mirror, side tables, and a
              chair. The room also has a large window, letting in lots of
              natural light.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-4/3 bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom2_4.avif"
                alt="King-size master bedroom at Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 496px"
                className="object-cover"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:col-span-2 bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom2_1.avif"
              alt="Master bedroom with large window at Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom2_2.avif"
              alt="Master bedroom interior at Hillside House, Elgol"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row-reverse lg:items-start lg:justify-between">
          <div className="px-4 py-2 mx-auto">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Double Bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed mb-4">
              With views to the front of the property, the second bedroom is a
              comfortable double bedroom with a king-size bed, bedside cabinets,
              and a wardrobe.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-4/3 bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom1_4.avif"
                alt="Double bedroom with king-size bed at Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 496px"
                className="object-cover"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:col-span-2 bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom1_3.avif"
              alt="Double bedroom with garden views at Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom1_2.avif"
              alt="Double bedroom wardrobe and furnishings at Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-4 py-2 mx-auto">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Twin Bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The third bedroom is a good-sized twin bedroom with two full-size
              single beds. The bedroom also has bedside cabinets and is located
              next door to the family bathroom.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-4/3 bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom3_3.avif"
                alt="Twin bedroom with two single beds at Hillside House"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 496px"
                className="object-cover"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:col-span-2 bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom3_2.avif"
              alt="Twin bedroom interior at Hillside House, Elgol"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom3_4.avif"
              alt="Twin bedroom adjacent to bathroom at Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-4 md:text-4xl lg:text-5xl">
            Bathroom
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-lg xl:text-xl text-foreground">
            The family bathroom is bright and well supplied, featuring a bath
            with shower overhead and a washbasin.
          </p>
        </div>
        <div className="w-full relative aspect-video">
          <Image
            src="/bathroom_3.avif"
            alt="Family bathroom with bath and overhead shower at Hillside House"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 500px, 100vw"
            className="rounded-sm object-cover"
          />
        </div>
      </div>

      <div className="grid gap-y-16 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-4 md:text-4xl lg:text-5xl">
            Outside
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <div className="w-full">
            <p className="px-4 text-lg xl:text-xl mx-auto max-w-6xl text-foreground mb-4">
              The property benefits from a private enclosed garden to the rear,
              featuring a spectacular view of the Cuillin mountains. There is a
              patio area with garden furniture for outdoor dining.
            </p>
            <p className="px-4 text-lg xl:text-xl mx-auto max-w-6xl text-foreground">
              At the front of the property, there is off-road parking for two
              cars.
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative w-full  aspect-video">
            <Image
              src="/outside_2.avif"
              alt="Rear garden with patio area at Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 496px"
              className="rounded-sm object-cover"
            />
          </div>
          <div className="relative w-full  aspect-video">
            <Image
              src="/outside_4.avif"
              alt="Outdoor view toward the Cuillin mountains from Hillside House"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 496px"
              className="rounded-sm object-cover"
            />
          </div>
        </div>
      </div>
      <div className="grid gap-y-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-4 md:text-4xl lg:text-5xl">
            Around
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <div className="w-full">
            <p className="px-4 text-lg xl:text-xl max-w-6xl mx-auto text-foreground mb-4">
              The property is located in Elgol, a picturesque village on the
              Isle of Skye. Elgol is known for its stunning views of the Cuillin
              mountain range and its proximity to some of Skye’s most beautiful
              beaches and hiking trails.
            </p>
            <p className="px-4 text-lg xl:text-xl max-w-6xl mx-auto text-foreground">
              There are many walks to explore and boat trips available from the
              harbour, including trips to the nearby Loch Coruisk and the
              surrounding islands. Elgol also has a few local amenities,
              including a pub and a café, making it a convenient base for
              exploring the Isle of Skye.
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative w-full  aspect-video">
            <Image
              src="/skye_1.avif"
              alt="Elgol harbour and village on the Isle of Skye"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 496px"
              className="rounded-sm object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="relative w-full aspect-video">
            <Image
              src="/outside_5.avif"
              alt="Scenic view of the Isle of Skye near Elgol"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 496px"
              className="rounded-sm object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
        </div>
      </div>

      <div className="bg-foreground/90 rounded-sm py-10 px-6 mt-12">
        <h2 className="text-2xl font-semibold text-background mb-4">
          Features &amp; Facilities
        </h2>
        <div className="w-16 h-1 bg-accent mb-6 rounded" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-background list-disc list-inside px-6">
          <li>Sleeps six</li>
          <li>Three bedrooms</li>
          <li>Dog friendly</li>
          <li>Countryside setting</li>
          <li>Modern renovation</li>
          <li>Off-road parking for two cars</li>
          <li>TV in living room</li>
          <li>PlayStation</li>
          <li>WiFi</li>
          <li>Fridge/freezer</li>
          <li>Washing machine</li>
          <li>Electric cooker</li>
          <li>Induction hob</li>
          <li>Dishwasher</li>
          <li>Bed linen provided</li>
          <li>Toaster</li>
          <li>Microwave</li>
          <li>Hairdryers</li>
        </ul>
      </div>
    </section>
  );
}
