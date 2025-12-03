"use client";
import { useState } from "react";
import Script from "next/script";

export default function BookingWidget() {
  const [widgetReady, setWidgetReady] = useState(false);

  return (
    <div>
      <Script
        src="https://hostex.io/app/assets/js/hostex-widget.js?version=20251202183636"
        type="module"
        strategy="afterInteractive"
        onLoad={() => setWidgetReady(true)}
      />
      <div className="absolute w-full flex justify-center items-start">
        {widgetReady && (
          <div
            style={{
              minWidth: 320,
              maxWidth: 500,
              width: "100%",
              minHeight: 400,
            }}
            className=""
            dangerouslySetInnerHTML={{
              __html: `<hostex-booking-widget listing-id="114752" id="eyJob3N0X2lkIjoiMTAzNjI0Iiwid2lkZ2V0X2hvc3QiOiJodHRwczovL3cuaG9zdGV4Ym9va2luZy5zaXRlIn0="></hostex-booking-widget>`,
            }}
          />
        )}
      </div>
    </div>
  );
}
