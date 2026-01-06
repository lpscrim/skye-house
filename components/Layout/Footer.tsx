import AnimateMe from "../Animations/AnimateMe";

export default function Footer() {
  return (
    <footer className="w-full bg-foreground/90 text-background pb-6 pt-10 px-4 sm:px-8 mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 items-center">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 items-center">
          <a
            href="mailto: hillsidehouse.elgol@gmail.com"
            className="hover:underline transition text-sm sm:text-base"
          >
            <span className="font-semibold ">Email:</span>{" "}
             hillsidehouse.elgol@gmail.com
          </a>
          <span className="hidden sm:inline-block text-accent/40">|</span>
          <a href="tel:+447934023720" className="hover:underline transition text-sm sm:text-base">
            <span className="font-semibold ">Phone:</span>{" "}
            +447934023720
          </a>
        </div>
        <div className="w-full border-t border-accent/20 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} Hillside House. All rights
            reserved.
          </p>
          <div className="flex gap-2 items-center">
            <p className="text-xs sm:text-sm ">Site by:</p>
            <AnimateMe />
          </div>
        </div>
      </div>
    </footer>
  );
}
