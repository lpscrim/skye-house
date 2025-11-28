import Image from "next/image";

    export default function Hero() {
      return (
        <section id="hero" className="w-lvw flex flex-col items-center justify-center ">
        <div className="w-lvw h-lvh relative">  
          <Image
            src="/livingroom_1.avif"
            alt="living room"
            fill
            className=" object-cover brightness-120"
          />
        </div>
        </section>
        );
    }