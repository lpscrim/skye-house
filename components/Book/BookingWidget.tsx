"use client";
import { useState, useRef, useEffect } from "react";

export default function BookingWidget() {
  const [widgetReady, setWidgetReady] = useState(false);
  const [error, setError] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let retryTimeout: NodeJS.Timeout | null = null;
    const containerNode = widgetContainerRef.current;

    const loadScript = () => {
      setWidgetReady(false);
      setError(false);

      // Remove previous script if exists
      const prevScript = document.getElementById("hostex-widget-script");
      if (prevScript) prevScript.remove();

      // Remove previous widget if exists
      if (widgetContainerRef.current) {
        widgetContainerRef.current.innerHTML = "";
      }

      const script = document.createElement("script");
      script.id = "hostex-widget-script";
      script.src = "https://hostex.io/app/assets/js/hostex-widget.js?version=20251202183636";
      script.type = "module";
      script.async = true;

      script.onload = () => {
        setWidgetReady(true);
        setError(false);
      };
      script.onerror = () => {
        setError(true);
        setWidgetReady(false);
        retryTimeout = setTimeout(loadScript, 3000);
      };

      document.body.appendChild(script);
    };

    loadScript();

    return () => {
      if (retryTimeout) clearTimeout(retryTimeout);
      const prevScript = document.getElementById("hostex-widget-script");
      if (prevScript) prevScript.remove();
      if (containerNode) containerNode.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    if (widgetReady && widgetContainerRef.current) {
      widgetContainerRef.current.innerHTML = `<hostex-booking-widget listing-id="114752" id="eyJob3N0X2lkIjoiMTAzNjI0Iiwid2lkZ2V0X2hvc3QiOiJodHRwczovL3cuaG9zdGV4Ym9va2luZy5zaXRlIn0="></hostex-booking-widget>`;
    }
  }, [widgetReady]);

  return (
    <div>
      <div className="w-full flex justify-center items-start">
        {error && (
          <div className="text-red-500 p-4">
            Booking widget failed to load. Retrying...
          </div>
        )}
        <div
          ref={widgetContainerRef}
          style={{
            minWidth: 320,
            maxWidth: 500,
            width: "100%",
            minHeight: 400,
          }}
        />
        {!widgetReady && !error && (
          <div className="p-4 text-accent/70">Loading booking widget...</div>
        )}
      </div>
    </div>
  );
}
