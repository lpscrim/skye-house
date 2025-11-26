import Image from "next/image";
export default function Home() {
  return (
    <div className="flex w-lvw bg-background font-sans">
      <main className="flex h-lvh w-full flex-col items-center justify-between py-32 px-16 ">
        <div className="w-lvw ">  
          <Image
            src="/livingroom_1.avif"
            alt="living room"
            fill
            className=" object-cover"
          />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Welcome to Hillside House</h1>
        <p className="mt-4 text-lg text-foreground">
          Your cozy retreat in Elgol, Skye, Scotland.
        </p>

      </main>
    </div>
  );
}
