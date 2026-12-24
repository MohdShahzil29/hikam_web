"use client";

import { useEffect, useRef, useState } from "react";
import { mdiArrowLeft, mdiArrowRight } from "@mdi/js";
import AndroidPhone from "./android-phone";
import Icon from "./icon";

// Real app screenshots, in the order of the dictionary's `home.hero.screens` captions
const SCREENS = [
  "01-home",
  "02-today",
  "03-ask",
  "04-prayer-times",
  "05-quran-audio",
  "06-fatawa",
  "07-qibla",
  "08-duas",
  "09-prayer-tracker",
  "10-tasbih",
  "11-calendar",
  "12-zakat",
].map((name) => `/screens/${name}.webp`);

// By distance from the centre phone: sideways shift (% of a phone's width), size and inward tilt
const SHIFT = [0, 92, 172];
// The front phone stands tall; the ones behind it sit lower and smaller so it rises above them
const SCALE = [1, 0.78, 0.64];
const TILT = [0, 14, 20];
const DROP = [0, 9, 15]; // % of a phone's height
const AUTOPLAY_MS = 3500;

export default function ScreenCarousel({ captions, prev, next }: { captions: string[]; prev: string; next: string }) {
  const n = SCREENS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pointerX = useRef<number | null>(null);

  const go = (step: number) => setActive((a) => (a + step + n) % n);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    if (root.current) seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  // Turn the carousel on its own while it is in view, unless the visitor is using it or prefers less motion
  useEffect(() => {
    if (paused || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, onScreen, n]);

  return (
    <div
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={captions[active]}
    >
      {/* The phones are laid out left to right in both languages */}
      <div
        dir="ltr"
        className="relative mx-auto h-[430px] touch-pan-y select-none [perspective:1600px] md:h-[545px]"
        onPointerDown={(e) => (pointerX.current = e.clientX)}
        onPointerUp={(e) => {
          if (pointerX.current === null) return;
          const dx = e.clientX - pointerX.current;
          pointerX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {SCREENS.map((src, i) => {
          // Shortest way round from the active phone, so the ring wraps both ways
          let offset = i - active;
          if (offset > n / 2) offset -= n;
          if (offset < -n / 2) offset += n;
          const distance = Math.min(Math.abs(offset), 2);
          const side = Math.sign(offset);
          const shown = Math.abs(offset) <= 2;
          return (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              tabIndex={offset === 0 || !shown ? -1 : 0}
              aria-label={captions[i]}
              aria-hidden={!shown}
              className={`absolute top-0 left-1/2 w-[185px] rounded-[2.4rem] transition-[transform,opacity] duration-700 ease-out-soft md:w-[238px] ${
                !shown ? "pointer-events-none opacity-0" : distance === 2 ? "opacity-0 sm:opacity-100" : "opacity-100"
              } ${offset === 0 ? "cursor-default" : "cursor-pointer"}`}
              style={{
                transform: `translateX(calc(-50% + ${side * SHIFT[distance]}%)) translateY(${DROP[distance]}%) scale(${SCALE[distance]}) rotateY(${-side * TILT[distance]}deg)`,
                zIndex: 10 - distance,
              }}
            >
              <AndroidPhone
                src={src}
                alt={captions[i]}
                sizes="(min-width: 768px) 238px, 185px"
                front={offset === 0}
              />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={prev}
          className="glass absolute top-1/2 left-2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full text-green-deep [--glass-fill:0.9] transition-transform duration-150 active:scale-95 md:left-6 xl:left-[calc(50%-36rem)]"
        >
          <Icon path={mdiArrowLeft} className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={next}
          className="glass absolute top-1/2 right-2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full text-green-deep [--glass-fill:0.9] transition-transform duration-150 active:scale-95 md:right-6 xl:right-[calc(50%-36rem)]"
        >
          <Icon path={mdiArrowRight} className="size-6" />
        </button>
      </div>

      <p className="mt-2 text-center font-display text-xl" aria-live="polite">
        {captions[active]}
      </p>
      <div dir="ltr" className="mt-1 flex justify-center">
        {SCREENS.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={captions[i]}
            aria-current={i === active}
            className="group grid h-6 w-6 place-items-center"
          >
            <span
              className={`h-1.5 w-4 rounded-full transition-[background-color] duration-300 ${i === active ? "bg-green" : "bg-line group-hover:bg-green-light"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
