"use client";

import React from "react";
import { useState } from "react";
import Contact from "@/components/Contact/ContactForm";
import Button from "@/components/UI/Button";

export default function ContactButton({
  children,
  className,
  style,
  aria,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  aria?: string;
}>) {
  const [open, setOpen] = useState(false);

  return (
    <span className="inline-flex">
      <Button
        aria={aria}
        className={className}
        onClick={() => setOpen(true)}
        style={style}
      >
        {children}
      </Button>

      <Contact open={open} setOpen={setOpen} />
    </span>
  );
}
