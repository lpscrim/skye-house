"use client";
import Button from "../UI/Button";
import { useEffect, useState } from "react";
import Link from "next/link";
import ContactButton from "../Contact/ContactButton";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isFixed, setIsFixed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (pathname === "/rooms") {
        setIsFixed(true);
        return;
      }

      const hero = document.getElementById("hero");
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      setIsFixed(window.scrollY >= heroHeight - 62);
    };

    window.addEventListener("resize", handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return (
    <header
      className={`${
        isFixed ? "fixed top-0 bg-foreground/80" : "absolute bottom-0"
      } left-0 z-200 w-lvw text-background transition-all duration-300`}
    >
      <div
        className={`${
          isFixed
            ? "hidden"
            : "block"
        } w-full bg-foreground/89 pt-10 pb-4 pointer-events-none`}
      >
        <div
          id="title"
          className="text-5xl/6 md:text-6xl/8 lg:text-7xl/12 tracking-wider text-center text-background "
        >
          Hillside House
        </div>
        <div id="subtitle" className="text-center mt-3 text-base/6 md:text-lg/6 lg:text-xl/6 text-accent/70 italic">
          Elgol, Isle of Skye
        </div>
      </div>
      <nav
        aria-label="Global"
        className="bg-foreground/89 mx-auto flex w-full items-center overflow-hidden justify-end px-2 py-4 sm:px-8 max"
      >
        <div
          className={`flex text-accent w-full items-center justify-center  relative`}
        >
          <div
            className={`${
              isFixed ? "opacity-100" : "opacity-0"
            } flex xl:pl-10 items-center absolute left-4 sm:left-0 gap-x-4 transition-all duration-500`}
          >
            <div className="hidden xl:block mt-1 font-light text-md lg:text-lg text-accent font-simplifica text-center tracking-widest">
              Hillside House
            </div>

          </div>
          <div className="nav ml-5 xl:ml-12 mt-1 text-base/6 lg:text-lg/6 gap-x-8 xl:gap-x-16 items-center flex">
            <Button>
              <Link
                href="/"
                className="hover:brightness-150 rounded-xs pt-1 px-2 transition-all duration-500"
              >
                HOME
              </Link>
            </Button>
            <Button>
              <Link
                href="/rooms"
                className="hover:brightness-150 rounded-xs pt-1 px-2 transition-all duration-500"
              >
                ROOMS
              </Link>
            </Button>
            <Button>
              <Link
                href="/#book"
                className="hover:brightness-150 rounded-xs pt-1 px-2 transition-all duration-500"
              >
                BOOK
              </Link>
            </Button>
            <ContactButton aria="Contact" aria-label="Contact" className="block sm:hidden rounded-md shadow-none hover:shadow-none pl-3 pr-2">
              <EnvelopeIcon className="size-5 sm:size-6 lg:size-7" />
            </ContactButton>
          </div>
          <div className="hidden sm:flex items-center absolute right-3 sm:right-0 xl:pr-10 mt-0.5">
            <ContactButton aria="Contact" aria-label="Contact" className="rounded-md shadow-none hover:shadow-none">
              <EnvelopeIcon className="size-5 sm:size-6 lg:size-7" />
            </ContactButton>
          </div>
        </div>
      </nav>
    </header>
  );
}
