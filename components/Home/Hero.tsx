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
        <h1 className="sr-only">Hillside House in Elgol, Isle of Skye</h1>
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
      </div>
    </section>
  );
}