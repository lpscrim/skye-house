import BookingWidget from "@/components/Book/BookingWidget";

export default function Book() {
  return (
    <section className="container mx-auto space-y-8 px-2 pt-22 ">
      <div className="min-h-[69lvh]">
        <div className="flex flex-col gap-y-8 items-center mx-auto lg:flex-row lg:items-start lg:justify-between ">
          <div className="flex-1 px-6">
            <h1 className="text-foreground text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Booking Hillside House
            </h1>
            <p className="text-foreground mt-8 mx-auto max-w-2xl text-lg xl:text-xl font-medium leading-relaxed">
              Booking Hillside House is quick and easy with our online booking calendar. 
              Simply select your arrival day and the number of nights you wish to stay to be directed to our online booking form.
              Hillside House is available to rent throughout the year and we look forward to welcoming you soon.
              If you have any questions or wish to discuss booking, please contact us via email or phone.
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
