"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/UI/Button";

const loadContactForm = () => import("@/components/Contact/ContactForm");
const ContactForm = dynamic(loadContactForm, { ssr: false });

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
  // Stays mounted after the first open so the closing transition can play.
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <span
      className="inline-flex"
      onPointerEnter={loadContactForm}
      onFocus={loadContactForm}
    >
      <Button
        aria={aria}
        className={className}
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
        }}
        style={style}
      >
        {children}
      </Button>

      {hasOpened && <ContactForm open={open} setOpen={setOpen} />}
    </span>
  );
}
