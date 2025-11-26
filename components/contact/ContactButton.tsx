"use client";

import React from "react";
import { useState } from "react";
import Contact from "@/components/contact/ContactForm";
import Button from "@/components/ui/Button";

export default function ContactButton({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="z-999">
      <Button
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </Button>

      <Contact open={open} setOpen={setOpen} />
    </div>
  );
}
