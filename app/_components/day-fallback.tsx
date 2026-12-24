"use client";

import { useEffect } from "react";

// Browsers without CSS scroll timelines (Firefox): move the hero's paused animations by hand. Elsewhere
// this does nothing and the browser runs them itself, off the main thread.
export default function DayFallback({ stageId }: { stageId: string }) {
  useEffect(() => {
    const stage = document.getElementById(stageId);
    if (!stage || CSS.supports("(animation-timeline: view()) and (animation-range: contain 0% contain 100%)")) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)));
      stage.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stageId]);

  return null;
}
