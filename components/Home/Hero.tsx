export default function Hero() {
  return (
    <section id="hero" className="flex w-lvw flex-col items-center justify-center">
      <div className="relative h-svh w-lvw overflow-hidden">
        <h1 className="sr-only">Hillside House in Elgol, Isle of Skye</h1>
        <picture>
          <source media="(min-width: 640px)" srcSet="/main1.webp" />
          <img
            src="/Hero_2.webp"
            alt="Interior of Hillside House living room"
            fetchPriority="high"
            className="h-full w-full object-cover object-[70%_center] brightness-105 sm:object-[60%_center]"
          />
        </picture>
      </div>
    </section>
  );
}