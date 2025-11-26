"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import ContactButton from "../contact/ContactButton";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

import {
  Dialog,
  DialogPanel,
} from "@headlessui/react";

import NavIcon from "../ui/NavIcon";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="absolute top-0 left-0 z-200 w-lvw bg-foreground/40 text-text brightness-120">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-360 items-center justify-between px-6 py-3 lg:px-8"
      >
        <div className="flex lg:flex-1 items-center ">
          <Link href="/" className="-m-1.5 p-2">
            <h2 className="mr-3 text-xl/6 font-semibold text-text hover:text-secondary transition-colors">
              Hillside House
            </h2>
          </Link>
        </div>
        <div className="flex lg:hidden z-9999">
          <button
            type="button"
            onClick={() => mobileMenuToggle()}
            className="inline-flex items-center justify-center rounded-md cursor-pointer -mr-5"
          >
            <NavIcon
              open={mobileMenuOpen}
              color="foreground"
              hoverColor="secondary"
            />
            <span className="sr-only">toggle display menu</span>
          </button>
        </div>
        {/* Desktop */}

        <div className="hidden lg:flex lg:gap-x-12 lg:items-center">
          <Link
            href="/about/nikwax"
            className={`text-lg/6 font-semibold hover:text-secondary transition-colors ${
              pathname?.startsWith("/about") ? "text-accent" : ""
            }`}
          >
            Home
          </Link>

          <Link
            href="/order/about"
            className={`text-lg/6 font-semibold hover:text-secondary transition-colors ${
              pathname?.startsWith("/order") ? "text-accent" : ""
            }`}
          >
            Rooms
          </Link>

          <Link
            href="/gallery"
            className={`text-lg/6 font-semibold hover:text-secondary transition-colors${
              pathname === "/gallery" ? "text-accent" : ""
            }`}
          >
            Book
          </Link>

          <ContactButton>
            <EnvelopeIcon className="size-6  "/>
          </ContactButton>
        </div>
      </nav>
      {/* Mobile */}
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50 pointer-events-none" />
        <DialogPanel className="fixed inset-y-0 right-0 z-150 w-full overflow-y-auto bg-background text-text px-6 py-6 sm:max-w-[20rem] ">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className=" rounded-md px-5.5 py-5 -mr-3 z-9999 cursor-pointer"
            >
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 border divide-y divide-text-secondary/10">
              <div className="space-y-2 py-6">
                <Link
                  href="/"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:backdrop-brightness-150`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:backdrop-brightness-150`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Rooms
                </Link>
                <Link
                  href="/"
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold  hover:backdrop-brightness-150 `}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book
                </Link>
              </div>
              <Link className="py-6" href="#">
                <ContactButton>
                  <EnvelopeIcon className="size-6 pb-1 -mb-2.5" />
                  <span className="ml-2 text-sm font-bold">Contact us</span>
                </ContactButton>
              </Link>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
