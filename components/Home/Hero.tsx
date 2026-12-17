import { getImageProps } from "next/image";

// Pre-sized AVIFs in public/hero, so the first image needs no on-demand resizing.
const DESKTOP_SRCSET = "/hero/desktop-1280.avif 1280w, /hero/desktop-1920.avif 1920w";
const MOBILE_SRCSET =
  "/hero/mobile-640.avif 640w, /hero/mobile-828.avif 828w, /hero/mobile-1063.avif 1063w";

export default function Hero() {
  // Fallback for browsers without AVIF support.
  const { props: fallback } = getImageProps({
    src: "/Hero_2.avif",
    alt: "Interior of Hillside House living room",
    width: 1063,
    height: 1888,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
    className:
      "h-full w-full object-cover object-[70%_center] brightness-105 sm:object-[60%_center]",
  });

  return (
    <section id="hero" className="flex w-lvw flex-col items-center justify-center">
      <div className="relative h-svh w-lvw overflow-hidden">
        <picture>
          <source
            media="(min-width: 640px)"
            type="image/avif"
            srcSet={DESKTOP_SRCSET}
            sizes="100vw"
          />
          <source type="image/avif" srcSet={MOBILE_SRCSET} sizes="100vw" />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
          <img {...fallback} />
        </picture>
      </div>
    </section>
  );
}
