'use client'
import { useState } from "react";
import Script from "next/script";

export default function Book() {
  const [widgetReady, setWidgetReady] = useState(false);

  return (
    <div className="min-h-lvh w-full text-foreground flex flex-col items-center justify-center gap-4">
      <h1>Booking</h1>
      <p>PAGE COMING SOON!</p>
      <Script
        src="https://hostex.io/app/assets/js/hostex-widget.js?version=20251202183636"
        type="module"
        strategy="afterInteractive"
        onLoad={() => setWidgetReady(true)}
      />
      <div className="w-full flex justify-center items-center">
        {widgetReady && (
          <div
            style={{ minWidth: 320, maxWidth: 500, width: "100%", minHeight: 400 }}
            dangerouslySetInnerHTML={{
              __html: `<hostex-booking-widget listing-id="114752" id="eyJob3N0X2lkIjoiMTAzNjI0Iiwid2lkZ2V0X2hvc3QiOiJodHRwczovL3cuaG9zdGV4Ym9va2luZy5zaXRlIn0="></hostex-booking-widget>`,
            }}
          />
        )}
      </div>
    </div>
  );
}
