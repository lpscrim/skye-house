import { useEffect, useRef } from "react";
import { createTimeline } from "animejs";

interface AnimateTextProps {
  text: string;
  className?: string;
}

export default function AnimateText({ text, className = "" }: AnimateTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) {
      return;
    }
    ref.current.innerHTML = text.replace(/\S/g, "<span class='letter'>$&</span>");
    const letters = ref.current.querySelectorAll(".letter");
    const timeline = createTimeline({ loop: false });

    timeline
      .add(letters, {
        translateX: [0, -30],
        opacity: [1, 0],
        easing: "easeInExpo",
        duration: 1100,
        delay: (_el, i) => 100 + 30 * i,
      })
      .add(letters, {
        translateX: [40, 0],
        translateZ: 0,
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1200,
        delay: (_el, i) => 500 + 30 * i,
      });

    // Optional: cleanup
    return () => {
      timeline.pause();
    };
  }, [text]);

  return <div ref={ref} className={`ml12 ${className}`}></div>;
}