import type { Metadata } from "next";
import Link from "next/link";
import BookingWidget from "@/components/Book/BookingWidget";
import ContactButton from "@/components/Contact/ContactButton";

export const metadata: Metadata = {
  title: "Book Your Stay | Hillside House",
  description:
    "Book your stay at Hillside House in Elgol, Isle of Skye. Contact us directly to reserve dates or book instantly via Airbnb.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Book Your Stay | Hillside House",
    description:
      "Book your stay at Hillside House in Elgol, Isle of Skye. Contact us directly to reserve dates or book instantly via Airbnb.",
    url: "/book",
    type: "website",
  },
};

export default function Book() {
  return (
    <section className="container mx-auto space-y-8 px-2 pt-22 ">
      <div className="min-h-[69lvh]">
        <div className="flex flex-col gap-y-8 items-center mx-auto lg:flex-row lg:items-start lg:justify-between ">
          <div className="flex-1 px-6">
            <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Booking Hillside House
            </h1>
            <p className="text-foreground/20 mt-8 mx-auto max-w-2xl text-lg xl:text-xl font-medium leading-relaxed line-through">
              Booking Hillside House is quick and easy with our online booking calendar. 
              Simply select your arrival day and the number of nights you wish to stay to be directed to our online booking form.
              Hillside House is available to rent throughout the year and we look forward to welcoming you soon.
              If you have any questions or wish to discuss booking, please contact us via email or phone.
            </p>
            <p className=" flex flex-col xl:flex-row text-red-500 bg-transparent mt-12 text-xl max-w-3xl font-semibold mx-auto text-center">
              Calendar coming soon, Please {" "}<ContactButton className="z-10 px-1 xl:mx-1 border rounded-sm mx-auto "> Contact Us</ContactButton>
               {" "} to book directly for a cheaper price.
            </p>
            <p className="text-foreground mt-10 max-w-xl text-lg font-medium leading-relaxed mx-auto text-center">
              Or book {" "}
              <Link
                href="https://www.airbnb.com/rooms/903675085739112721"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary underline hover:text-foreground /80 transition"
              >Here</Link> {" "}
              via Airbnb to immediately reserve your dates.
            </p>
          </div>
          <div className="w-full max-w-md space-y-4 py-6">
            <div className="relative">
              <BookingWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
