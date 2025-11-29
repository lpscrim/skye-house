import Image from "next/image";

export default function Rooms() {
  return (
    <section id="rooms" className="container mx-auto space-y-16 px-2 pt-12">
      <div className="text-center max-w-4xl mx-auto space-y-4 pt-18 pb-8 border-b border-foreground/20">
        <div className="px-4 ">
          <h2 className="text-foreground underline text-4xl underlined font-bold tracking-tight md:text-5xl lg:text-6xl pb-8">
            Rooms & Features
          </h2>
          <p className="px-4 py-6 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
            Luxury, two bedroom, dog friendly holiday cottage in North Devon
            sleeping four. The Shippon at Park View is a beautiful, couple and
            family friendly holiday home located close to North Devon`s beaches
            and Exmoor National Park. Inside, the cottage, which has underfloor
            heating has been tastefully decorated throughout and is equipped to
            a high standard, outside guests can sit back and relax as they enjoy
            the privacy of their pretty, enclosed courtyard complete with BBQ
            and hot tub. This really is a cottage for all seasons.
          </p>
        </div>
      </div>
      <div className="space-y-4 pt-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Living Room
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Shippon at Park View is a modern, character cottage. Its warm
              and inviting atmosphere is best captured in its large living room
              where wood floors and beams are combined with stylish furnishings.
              The living room has two comfy sofas and an armchair and is the
              ideal place to unwind. The living room also features a
              wall-mounted smart TV and a playstation.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-square bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_2.avif"
                alt="Living room"
                fill
                className="object-cover"
              />
              <div className="bg-background/0 absolute inset-0" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_3.avif"
              alt="Living room"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/0 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/window.webp"
              alt="Window"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/15 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row-reverse lg:items-start lg:justify-between">
          <div className=" px-4 py-2">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Kitchen
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The large, bright and well equipped kitchen has everything you
              will need to enjoy a self-catering holiday in North Devon,
              including, a fridge/freezer, an electric cooker, an induction hob,
              a coffee machine and a dishwasher. A washing machine is also
              fitted and can be found with other cleaning essentials in the
              hallway cupboard near the front door.
              <br />
              Meals for all the family can be enjoyed at the large dining table,
              which comfortably seats 4-6 guests.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-square bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/kitchen_1.avif"
                alt="Kitchen"
                fill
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
              alt="Kitchen"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/kitchen_3.avif"
              alt="Kitchen"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Master bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed mb-2">
              With views of the courtyard the Master Bedroom is the perfect
              place to get a good night`s sleep. The large king-size bed is
              central to the bedroom, which also has a fitted wardrobe, a
              wall-mounted TV and a dressing table.
            </p>
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Master Bedroom benefits from its own bathroom, which
              is fitted with a walk-in shower, a wash-basin and a WC.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-square bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom1_4.avif"
                alt="Master bedroom"
                fill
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
              alt="Master bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom1_2.avif"
              alt="Master bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Double bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed mb-2">
              With views of the courtyard the Master Bedroom is the perfect
              place to get a good night`s sleep. The large king-size bed is
              central to the bedroom, which also has a fitted wardrobe, a
              wall-mounted TV and a dressing table.
            </p>
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Master Bedroom benefits from its own bathroom, which
              is fitted with a walk-in shower, a wash-basin and a WC.
            </p>
          </div>
          <div className="w-full lg:max-w-md xl:max-w-[496px]">
            <div className="relative aspect-video lg:aspect-square bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom2_4.avif"
                alt="Double bedroom"
                fill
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
              alt="Double bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom2_2.avif"
              alt="Double bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-y-8 lg:items-start lg:justify-between">
          <div className="px-4 w-full">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Twin bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The second bedroom is a good sized twin bedroom with two full size
              single beds. The bedroom also has a bedside cabinates, a free-standing wardrobe
              and is located next door to the family bathroom.
            </p>
          </div>
          <div className="w-full">
            <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/bedroom3_3.avif"
                alt="Twin bedroom"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 100vw"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative aspect-video  bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom3_2.avif"
              alt="Twin bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/bedroom3_4.avif"
              alt="Twin bedroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2 md:text-4xl lg:text-5xl">
            Bathroom
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-lg xl:text-xl text-foreground">
            The family bathroom is bright and well supplied, featuring a bath with
            shower overhead and a wash-basin.
          </p>
        </div>
        <div className="w-full relative aspect-video">
          <Image
            src="/bathroom_3.avif"
            alt="Bathroom"
            fill
            sizes="(min-width: 1024px) 500px, 100vw"
            className="rounded-sm object-cover"
          />
          
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2 md:text-4xl lg:text-5xl">
            Outside
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-lg xl:text-xl text-foreground mb-2">
            The enclosed courtyard at The Shippon is a hidden gem. Accessed
            either via the car parking area or the kitchen, the paved courtyard
            is wonderfully private and comes with its own outside lighting.
          </p>
          <p className="px-4 text-lg xl:text-xl text-foreground">
            The hot tub is located under its own roof meaning it can be used in
            all weathers, there is also a comfy armchair for relaxing and a
            table seating four for alfresco dinners or summer evening BBQs.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative w-full lg:aspect-square aspect-video">
            <Image
              src="/outside_2.avif"
              alt=""
              fill
              className="rounded-sm object-cover"
            />
          </div>
          <div className="relative w-full lg:aspect-square aspect-video">
            <Image
              src="/outside_4.avif"
              alt=""
              fill
              className="rounded-sm object-cover"
            />
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2 md:text-4xl lg:text-5xl">
            Around
          </h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-lg xl:text-xl text-foreground mb-2">
            The property is located in Elgol, a picturesque village on the
            Isle of Skye. Elgol is known for its stunning views of the Cuillin
            mountain range and its proximity to some of Skye`s most beautiful
            beaches and hiking trails.
          </p>
          <p className="px-4 text-lg xl:text-xl text-foreground">
            There are many walks to explore and boat trips available from the
            harbour, including trips to the nearby Loch Coruisk and the
            surrounding islands. Elgol also has a few local amenities,
            including a pub and a café, making it a convenient base for
            exploring the Isle of Skye.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative w-full lg:aspect-square aspect-video">
            <Image
              src="/skye_1.avif"
              alt="Elgol harbour"
              fill
              className="rounded-sm object-cover"
            />
            <div className="bg-background/5 absolute inset-0"></div>
          </div>
          <div className="relative w-full lg:aspect-square aspect-video">
            <Image
              src="/skye_3.avif"
              alt="skye landscape"
              fill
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
          <li>Two bathrooms</li>
          <li>Countryside setting</li>
          <li>Modern renovation</li>
          <li>Off road parking for two cars</li>
          <li>TV in living room</li>
          <li>Playstation</li>
          <li>Wifi</li>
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
