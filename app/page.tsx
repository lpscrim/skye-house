import Image from "next/image";
export default function Home() {
  return (
    <div className="flex w-lvw font-sans">
      <main className="flex min-h-lvh w-full flex-col items-center justify-between  px-16 ">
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
      </main>
    </div>
  );
}
