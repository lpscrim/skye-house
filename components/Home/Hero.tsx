import Image from "next/image";

    export default function Hero() {
      return (
        <section id="hero" className="w-lvw flex flex-col items-center justify-center ">
        <div className="w-lvw h-svh relative">  
          <Image
            src="/Hero_2.webp"
            alt="living room"
            fill
            loading="eager"
            className=" object-cover brightness-105 object-[70%_center] sm:hidden"
          />
          <Image
            src="/main1.webp"
            alt="living room"
            fill
            loading="eager"
            className=" object-cover brightness-105 object-[60%_center] hidden sm:block"
          />
        </div>
        </section>
        );
    }