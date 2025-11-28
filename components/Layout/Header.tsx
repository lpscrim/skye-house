"use client";
import Button from "../ui/Button";
import { useState, useEffect } from "react";
import Link from "next/link";
import AnimateText from "../animations/AnimateText";
import ContactButton from "../contact/ContactButton";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
{
  /*import { Dialog, DialogPanel } from "@headlessui/react";*/
}
import NavIcon from "../ui/NavIcon";
{
  /*import Button from "../ui/Button";*/
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsFixed(window.scrollY >= heroHeight - 52);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // <-- Add this line to set initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      className={`${
        isFixed ? "fixed top-0 bg-foreground/80" : "absolute bottom-0 "
      } left-0 z-200 w-lvw  text-background transition-all duration-300`}
    >
      <div
        className={`${
          isFixed ? "hidden" : "block"
        } w-full bg-foreground/75 pt-10 pb-4 pointer-events-none`}
      >
        <div
          id="title"
          className=" text-5xl/6 md:text-6xl/8 lg:text-7xl/12 tracking-wider text-center text-background "
        >
          <AnimateText text="Hillside House" />
        </div>
        <div className="text-center mt-3 text-base/6 md:text-lg/6 lg:text-xl/6 text-accent/70 italic">
          <AnimateText text="Elgol, Isle of Skye" />
        </div>
      </div>
      <nav
        aria-label="Global"
        className="bg-foreground/75 mx-auto flex w-full items-center overflow-hidden justify-end px-2 py-4 sm:px-8 max"
      >
        <div className={`hidden z-9999`}>
          <button
            type="button"
            onClick={() => mobileMenuToggle()}
            className="inline-flex items-center rounded-md cursor-pointer -my-1.75"
          >
            <NavIcon
              open={mobileMenuOpen}
              color="accent"
              hoverColor="background"
            />
            <span className="sr-only">toggle display menu</span>
          </button>
        </div>
        {/* Desktop */}

        <div
          className={`flex text-accent w-full items-center justify-center  relative`}
        >
          <div
            className={`${
              isFixed ? "opacity-100" : "opacity-0"
            } flex items-center absolute left-4 sm:left-0 gap-x-4 transition-all duration-500`}
          >
            <div className="hidden sm:block mt-1 font-light text-sm md:text-md lg:text-lg text-background font-itc-eras text-center tracking-widest">
              <AnimateText text="Hillside House" />
            </div>
          </div>
          <div className="font-josefin-sans  mt-1 text-base/6 lg:text-lg/6 gap-x-7 items-center flex ">
            <Button>
              <Link
                href="/"
                className="hover:brightness-150 rounded-xs pt-1 px-2 transistion-all duration-500"
              >
                HOME
              </Link>
            </Button>
            <Button>
              <Link
                href="/"
                className="hover:brightness-150 rounded-xs pt-1 px-2 transistion-all duration-500"
              >
                ROOMS
              </Link>
            </Button>
            <Button>
              <Link
                href="/"
                className="hover:brightness-150 rounded-xs pt-1 px-2 animated-border transistion-all duration-500"
              >
                BOOK
              </Link>
            </Button>
          </div>
          <div className="flex items-center absolute right-4 sm:right-0 gap-x-4">
            <ContactButton className="rounded-md shadow-none hover:shadow-none ">
              <EnvelopeIcon className="size-6 lg:size-7" />
            </ContactButton>
          </div>
        </div>
      </nav>
      {/* Mobile */}
      {/*<Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="sm:hidden"
      >
        <div className="fixed inset-y-0 left-0 right-32 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-60 w-full overflow-y-auto text-text px-6 py-6 max-w-32 isolate">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className=" rounded-md px-7 py-5 -mr-3.5 -mt-5 z-9999 cursor-pointer"
            >
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6  divide-y ">
              <div className="space-y-2 py-6 flex text-background flex-col items-end">
                <Button
                  className="slide-in-right"
                  style={{ animationDelay: "0ms" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link
                    href="/"
                    className={`bg-foreground/85 rounded-sm px-2 py-2 min-w-20 text-base/7 font-semibold hover:bg-foreground hover:backdrop-brightness-150 transition-all`}
                  >
                    Home
                  </Link>
                </Button>
                <Button
                  className="slide-in-right"
                  style={{ animationDelay: "75ms" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link
                    href="/"
                    className={`bg-foreground/85 rounded-sm px-2 py-2 min-w-20 text-base/7 hover:bg-foreground font-semibold  hover:backdrop-brightness-150 transition-all`}
                  >
                    Rooms
                  </Link>
                </Button>
                <Button
                  className="slide-in-right "
                  style={{ animationDelay: "150ms" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link
                    href="/"
                    className={`bg-foreground/85 rounded-sm px-2 py-2 min-w-20 text-base/7 hover:bg-foreground font-semibold  hover:backdrop-brightness-150 transition-all`}
                  >
                    Book
                  </Link>
                </Button>

                <ContactButton
                  className="slide-in-right rounded-sm "
                  style={{ animationDelay: "300ms" }}
                >
                  <span className="bg-foreground/85 px-2 py-2 min-w-20 text-base/7 hover:bg-foreground hover:backdrop-brightness-150 font-semibold justify-end transition-all">
                    Contact
                  </span>
                </ContactButton>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>*/}
    </header>
  );
}
