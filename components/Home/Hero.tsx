import { getImageProps } from "next/image";

export default function Hero() {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/main1_sm.avif",
    alt: "Interior of Hillside House living room",
    width: 1920,
    height: 1080,
    quality: 75,
    priority: true,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    src: "/Hero_2.avif",
    alt: "Interior of Hillside House living room",
    width: 828,
    height: 1100,
    quality: 75,
    priority: true,
  });

  return (
    <section id="hero" className="flex w-lvw flex-col items-center justify-center">
      <div className="relative h-svh w-lvw overflow-hidden">
        <picture>
          <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes="100vw" />
          <img
            {...mobileImgProps}
            srcSet={mobileSrcSet}
            sizes="100vw"
            decoding="async"
            alt="Interior of Hillside House living room"
            className="h-full w-full object-cover object-[70%_center] brightness-105 sm:object-[60%_center]"
          />
        </picture>

        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/65 via-black/15 to-transparent">
          <div className="max-w-3xl px-6 pb-10 text-white md:px-12 md:pb-16 lg:px-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 md:text-sm">
              Holiday rental in Elgol
            </p>
            <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Isle of Skye holiday rental property
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
              3-bedroom pet-friendly self-catering escape with stunning Cuillin views and a peaceful Highland setting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}