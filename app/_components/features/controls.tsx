"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { mdiChevronDown } from "@mdi/js";
import type { Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { setCity, useCity, useNow } from "./live";
import { CITIES } from "./times";

// A row of choices with one pill that slides to the chosen one
export function Segments<T extends string | number>({
  options,
  value,
  onChange,
  label,
  className = "",
}: {
  options: { value: T; label: ReactNode; lang?: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  const at = options.findIndex((o) => o.value === value);
  return (
    <div role="group" aria-label={label} className={`ft-seg ${className}`} style={{ "--n": options.length, "--i": at } as CSSProperties}>
      <span className="ft-seg-pill" aria-hidden />
      {options.map((o) => (
        <button key={o.value} type="button" lang={o.lang} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

const two = (n: number) => String(Math.floor(n)).padStart(2, "0");
export const countdown = (ms: number) => `${two(ms / 36e5)}:${two((ms / 6e4) % 60)}:${two((ms / 1000) % 60)}`;

// The time left until `to`. The only part of the page that draws every second, on a small layer of its
// own (features.css), so that what is around it is not drawn again with it.
export function Countdown({ to }: { to: number }) {
  return <span className="ft-clock">{countdown(Math.max(0, to - useNow()))}</span>;
}

// A choice from a longer list: a button and a pane of glass with radio buttons. The browser opens and
// closes it (popover) and the arrow keys work by themselves. It is not a <select> because Chrome draws a
// whole sheet again, many times over, while the scroll moves one that has a <select> on it.
export function Picker<T extends string | number>({
  id,
  label,
  icon,
  options,
  value,
  onChange,
  columns = 1,
  className = "",
}: {
  id: string;
  label: string;
  icon?: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  columns?: 1 | 2;
  className?: string;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const width = columns * 144 + 12;

  // Above or below the button, wherever there is more room, and always inside the window
  const place = () => {
    const box = list.current;
    const at = button.current?.getBoundingClientRect();
    if (!box || !at) return;
    const up = at.top + at.height / 2 > innerHeight / 2;
    const left = Math.min(innerWidth - width - 12, Math.max(12, at.left + at.width / 2 - width / 2));
    Object.assign(box.style, {
      inset: up ? `auto auto ${innerHeight - at.top + 8}px ${left}px` : `${at.bottom + 8}px auto auto ${left}px`,
      maxHeight: `${up ? at.top - 88 : innerHeight - at.bottom - 24}px`,
      margin: "0",
    });
  };
  const close = () => list.current?.hidePopover();

  return (
    <>
      <button ref={button} type="button" popoverTarget={id} className={`ft-press flex items-center justify-between gap-2 rounded-full ps-4 pe-3 text-sm font-semibold ${className}`}>
        {icon && <Icon path={icon} className="-ms-1 size-5 shrink-0" />}
        <span className="sr-only">{label}:</span>
        {options.find((o) => o.value === value)?.label}
        <Icon path={mdiChevronDown} className="size-4 shrink-0" />
      </button>
      <div
        ref={list}
        id={id}
        popover="auto"
        role="radiogroup"
        aria-label={label}
        onBeforeToggle={(e) => e.newState === "open" && place()}
        onToggle={(e) => {
          if (e.newState !== "open") return;
          e.currentTarget.querySelector<HTMLElement>(":checked")?.focus({ preventScroll: true });
          addEventListener("scroll", close, { once: true, passive: true });
        }}
        onKeyDown={(e) => e.key === "Enter" && close()}
        className="ft-list glass glass-blur text-ink"
        style={{ width, "--columns": columns } as CSSProperties}
      >
        {options.map((o) => (
          // A click has chosen, the arrow keys are still looking
          <label key={o.value} onClick={(e) => e.detail > 0 && setTimeout(close)}>
            <input type="radio" name={id} checked={o.value === value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </>
  );
}

// The city the prayer times and the Qibla are worked out for, shared by both
export function CityPicker({ id, lang, label, className }: { id: string; lang: Lang; label: string; className: string }) {
  const city = useCity();
  return <Picker id={id} label={label} options={CITIES.map((c) => ({ value: c.id, label: c[lang] }))} value={city.id} onChange={setCity} columns={2} className={`h-9 min-w-28 ${className}`} />;
}
