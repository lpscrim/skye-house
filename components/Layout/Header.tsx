"use client";

import { useState, useEffect} from "react";
import Link from "next/link";
import Image from "next/image";
import ContactButton from "../contact/ContactButton";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
{/*import { Dialog, DialogPanel } from "@headlessui/react";*/}
import NavIcon from "../ui/NavIcon";
{/*import Button from "../ui/Button";*/}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight; 
      setIsFixed(window.scrollY >= heroHeight - 52);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      className={`${
        isFixed ? "fixed top-0 bg-foreground/90" : "absolute bottom-0 "
      } left-0 z-200 w-full  text-background transition-all duration-300`}
    > 
      {/*<div className={`${
        isFixed ? "py-0" : "py-16"} `}>
          <h2 id="title" className="text-6xl mx-auto -mb-6 flex w-full items center justify-center ">
            Hillside House</h2>
      </div>*/}
      <Image 
        src="/BG-Hillside2.png"
        alt="Hillside House Logo"
        width={2100}
        height={350}    
        className="mx-auto opacity-"
      />  
      <nav
        aria-label="Global"
        className="bg-foreground/65 mx-auto flex w-full items-center overflow-hidden justify-end px-2 py-3 sm:px-8"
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

        <div className={`
        flex text-background w-full items-center justify-center relative`}>
          <div className="gap-x-10 items-center flex">
            <Link
              href="/"
              className={`text-lg/6 mt-1 font-anek-devanagari hover:text-foreground transition-colors`}
            >
              HOME
            </Link>

            <Link
              href="/"
              className={`text-lg/6 mt-1 font-anek-devanagari hover:text-foreground transition-colors `}
            >
              ROOMS
            </Link>

            <Link
              href="/"
              className={`text-lg/6 mt-1 font-anek-devanagari hover:text-foreground transition-colors`}
            >
              BOOK
            </Link>
          </div>
          <div className="flex items-center absolute right-4 sm:right-0 gap-x-4">
            <ContactButton className="rounded-md shadow-none hover:shadow-none ">
              <EnvelopeIcon className="size-6 " />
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
