import AnimateMe from "../Animations/AnimateMe";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/app/lib/site";

export default function Footer() {
  return (
    <footer className="page-gutter w-full bg-foreground/90 text-background pb-6 pt-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 items-center">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 items-center">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:underline transition text-sm sm:text-base"
          >
            <span className="font-semibold ">Email:</span> {CONTACT_EMAIL}
          </a>
          <span className="hidden sm:inline-block text-accent/40">|</span>
          <a href={`tel:${CONTACT_PHONE}`} className="hover:underline transition text-sm sm:text-base">
            <span className="font-semibold ">Phone:</span> {CONTACT_PHONE}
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
