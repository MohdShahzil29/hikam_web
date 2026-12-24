"use client";

import { useEffect } from "react";

const QUIET = 1500; // ms in which nothing has moved

// Chrome draws a part of the page when it is about to scroll in, and the first time it also has to build the
// programs that takes: in the middle of the movement. So while nothing moves, what is still to come is put in
// the window for a frame, unseen and at half size (`data-ahead` in globals.css), and is ready when it is
// wanted. `parts` is a selector; they are taken one after the other, each as much as fits at a time.
export default function Ahead({ parts }: { parts: string }) {
  useEffect(() => {
    const later = [...document.querySelectorAll<HTMLElement>(parts)];
    let done = 0; // how much of the first of them has been in the window
    let quiet: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;

    const next = () => {
      const el = later[0];
      if (!el) return;
      el.removeAttribute("data-ahead");
      const { top, height } = el.getBoundingClientRect();
      if (top > innerHeight && done < height) {
        el.style.setProperty("--ahead", `${Math.round(-top - done / 2)}px`);
        el.setAttribute("data-ahead", "");
        done += innerHeight * 2;
      } else {
        later.shift();
        done = 0;
      }
      frame = requestAnimationFrame(next);
    };
    const wait = () => {
      clearTimeout(quiet);
      cancelAnimationFrame(frame);
      later[0]?.removeAttribute("data-ahead");
      if (later.length) quiet = setTimeout(() => (frame = requestAnimationFrame(next)), QUIET);
    };

    const moves = ["scroll", "pointermove", "pointerdown", "keydown"];
    moves.forEach((m) => window.addEventListener(m, wait, { passive: true }));
    wait();
    return () => {
      wait();
      clearTimeout(quiet);
      moves.forEach((m) => window.removeEventListener(m, wait));
    };
  }, [parts]);

  return null;
}
