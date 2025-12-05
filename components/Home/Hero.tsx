import Image from "next/image";

    export default function Hero() {
      return (
        <section id="hero" className="w-lvw flex flex-col items-center justify-center ">
        <div className="w-lvw h-svh relative">  
          <Image
            src="/main1.jfif"
            alt="living room"
            fill
            loading="eager"
            className=" object-cover brightness-115"
          />
        </div>
        </section>
        );
    }