export default function Hero() {
  return (
    <section id="hero" className="flex w-lvw flex-col items-center justify-center">
      <div className="relative h-svh w-lvw overflow-hidden">
        <h1 className="sr-only">Hillside House in Elgol, Isle of Skye</h1>
        <picture>
          <source media="(min-width: 640px)" srcSet="/main1_sm.avif" type="image/avif" />
          <img
            src="/Hero_2.avif"
            alt="Interior of Hillside House living room"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_center] brightness-105 sm:object-[60%_center]"
          />
        </picture>
      </div>
    </section>
  );
}