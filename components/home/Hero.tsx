import Image from "next/image";

    export default function Hero() {
      return (
        <section className="w-lvw  flex flex-col items-center justify-center ">
        <div className="w-lvw h-lvh relative">  
          <Image
            src="/livingroom_1.avif"
            alt="living room"
            fill
            className=" object-cover brightness-120"
          />
        </div>
        <div className="min-h-lvh">

        <p className="mt-4 text-lg text-foreground">
        </p>
        </div>
        <div className="w-lvw h-lvh relative">  
          <Image
            src="/window.jpg"
            alt="exterior of house"
            fill
            className=" object-cover"
          />
        </div>
        </section>
        );
    }