// ...place in components/home/RoomsFeatures.tsx

import Image from "next/image";

export default function RoomsFeatures() {
  return (
    <section id="rooms" className="container mx-auto space-y-16 px-2 pt-12">
      {/* Section: Living Room (text left, image right, then two full-width images below) */}
      <div className="space-y-8">
        {/* Top row: text + main image */}
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1 px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Living Room
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Shippon at Park View is a modern, character cottage. Its warm and inviting atmosphere is best captured in its large living room where wood floors and beams are combined with stylish furnishings. The living room has two comfy sofas and an armchair and is the ideal place to unwind. The living room also features a wall-mounted smart TV and a playstation.
            </p>
          </div>
          <div className="w-full ">
            <div className="relative aspect-video bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_1.svg"
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 100vw"
              />
              <div className="bg-background/5 absolute inset-0" />
            </div>
          </div>
        </div>
        {/* Bottom row: two full-width images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      {/* Section: Kitchen (image left, text right, then two full-width images below) */}
      <div className="space-y-8">
        {/* Top row: main image + text (reverse order) */}
        <div className="flex flex-col gap-y-8 lg:flex-row-reverse lg:items-start lg:justify-between">
          <div className="flex-1 px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Kitchen
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The large, bright and well equipped kitchen has everything you will need to enjoy a self-catering holiday in North Devon, including, a fridge/freezer, an electric cooker, an induction hob, a coffee machine and a dishwasher. A washing machine is also fitted and can be found with other cleaning essentials in the hallway cupboard near the front door.
              <br />
              Meals for all the family can be enjoyed at the large dining table, which comfortably seats 4-6 guests.
              <br />
              From the kitchen there is direct access to the courtyard.
            </p>
          </div>
          <div className="w-full">
            <div className="relative aspect-video bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_1.svg"
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 100vw"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        {/* Bottom row: two full-width images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative md:col-span-2 aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      {/* Section: Master Bedroom (text left, image right, then two full-width images below) */}
      <div className="space-y-8">
        {/* Top row: text + main image */}
        <div className="flex flex-col gap-y-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1 px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Master en-suite bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed mb-2">
              With views of the courtyard the Master Bedroom is the perfect place to get a good night's sleep. The large king-size bed is central to the bedroom, which also has a fitted wardrobe, a wall-mounted TV and a dressing table.
            </p>
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The Master Bedroom benefits from its own en-suite bathroom, which is fitted with a walk-in shower, a wash-basin and a WC.
            </p>
          </div>
          <div className="w-full">
            <div className="relative aspect-video bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_1.svg"
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 100vw"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        {/* Bottom row: two full-width images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative aspect-video md:col-span-2 bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      {/* Section: Twin Bedroom (image left, text right, then two full-width images below) */}
      <div className="space-y-8">
        {/* Top row: main image + text (reverse order) */}
        <div className="flex flex-col gap-y-8 lg:flex-row-reverse lg:items-start lg:justify-between">
          <div className="flex-1 px-4">
            <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Twin bedroom
            </h2>
            <div className="w-16 h-1 bg-accent my-4 rounded" />
            <p className="px-4 text-foreground max-w-3xl text-lg xl:text-xl font-medium leading-relaxed">
              The second bedroom is a good sized twin bedroom with two full size single beds. The bedroom also has a TV, a free-standing wardrobe and is located next door to the family bathroom.
            </p>
          </div>
          <div className="w-full">
            <div className="relative aspect-video md:aspect-auto bg-secondary/30 rounded-sm overflow-hidden">
              <Image
                src="/livingroom_1.svg"
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 100vw"
              />
              <div className="bg-background/5 absolute inset-0 " />
            </div>
          </div>
        </div>
        {/* Bottom row: two full-width images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative aspect-video  bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
          <div className="relative aspect-video bg-secondary/30 rounded-sm overflow-hidden">
            <Image
              src="/livingroom_1.svg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="bg-background/5 absolute inset-0 " />
          </div>
        </div>
      </div>

      {/* Bathroom */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Bathroom</h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-foreground">
            The family bathroom is large and spacious, featuring a bath with shower overhead, a wash-basin and a WC.
          </p>
        </div>
        <div className="w-full relative aspect-video">
          <Image src="/livingroom_1.svg" alt="" fill sizes="(min-width: 1024px) 500px, 100vw" className="rounded-sm object-cover" />
        </div>
      </div>

      {/* Outside */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="px-4">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Outside</h2>
          <div className="w-16 h-1 bg-accent mb-4 rounded" />
          <p className="px-4 text-foreground mb-2">
            The enclosed courtyard at The Shippon is a hidden gem. Accessed either via the car parking area or the kitchen, the paved courtyard is wonderfully private and comes with its own outside lighting.
          </p>
          <p className="px-4 text-foreground">
            The hot tub is located under its own roof meaning it can be used in all weathers, there is also a comfy armchair for relaxing and a table seating four for alfresco dinners or summer evening BBQs.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
           <div className="relative w-full aspect-video">
          <Image src="/livingroom_1.svg" alt="" fill className="rounded-sm object-cover" />
          </div> 
            <div className="relative w-full aspect-video">
          <Image src="/livingroom_1.svg" alt="" fill className="rounded-sm object-cover" />
          </div> 
        </div>
      </div>

      {/* Features List */}
      <div className="bg-foreground/90 rounded-sm py-10 px-6 mt-12">
        <h2 className="text-2xl font-semibold text-background mb-4">Features &amp; Facilities</h2>
        <div className="w-16 h-1 bg-accent mb-6 rounded" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-background list-disc list-inside">
          <li>Sleeps four</li>
          <li>Two bedrooms</li>
          <li>Hot tub</li>
          <li>Dog friendly</li>
          <li>Two bathrooms</li>
          <li>EV charging (rates apply)</li>
          <li>Countryside setting</li>
          <li>Modern renovation</li>
          <li>Off road parking for two cars</li>
          <li>Underfloor heating</li>
          <li>TV in living room</li>
          <li>TV in master bedroom</li>
          <li>TV in kitchen/dining room</li>
          <li>Playstation</li>
          <li>Wifi</li>
          <li>Fridge/freezer</li>
          <li>Washing machine</li>
          <li>Electric cooker</li>
          <li>Induction hob</li>
          <li>Dishwasher</li>
          <li>Travel cot on request</li>
          <li>High chair on request</li>
          <li>Bed linen provided</li>
          <li>Towels (not beach) provided</li>
          <li>Nespresso coffee machine</li>
          <li>Toaster</li>
          <li>Microwave</li>
          <li>Hairdryers</li>
          <li>Steamer</li>
          <li>Parking pass for Putsborough</li>
        </ul>
      </div>
    </section>
  );
}