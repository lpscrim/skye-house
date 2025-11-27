import Image from "next/image";
export default function Home() {
  return (
    <div className="flex w-lvw bg-background font-sans">
      <main className="flex min-h-lvh w-full flex-col items-center justify-between  px-16 ">
        <div className="w-lvw h-lvh ">  
          <Image
            src="/livingroom_1.avif"
            alt="living room"
            fill
            className=" object-cover brightness-120"
          />
        </div>
        <div className="min-h-lvh">
        <h1 className="text-4xl font-bold text-foreground">Welcome to Hillside House</h1>
        <p className="mt-4 text-lg text-foreground">
          Your cozy retreat in Elgol, Skye, Scotland.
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
