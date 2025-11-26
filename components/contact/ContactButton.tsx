"use client";

import React from "react";
import { useState } from "react";
import Contact from "@/components/contact/ContactForm";
import Button from "@/components/ui/Button";

export default function ContactButton({
  children,
  className,
  style,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="z-999">
      <Button
        className={className}
        onClick={() => setOpen(true)}
        style={style}
      >
        {children}
      </Button>

      <Contact open={open} setOpen={setOpen} />
    </div>
  );
}
