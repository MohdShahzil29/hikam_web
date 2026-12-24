"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Icon from "../icon";
import { OnScreen } from "./live";

const HEAD = 80; // the site header's room
const GAP = 12;

export type DeckItem = { id: string; icon: string; tag: string };

const idsOf = (el: HTMLElement) => (el.dataset.ids ?? "").split(" ");

// The features as a deck of sheets: each one stops under the header and the next slides over it, so there
// is never empty page between two features. The browser does the sliding (sticky) and the leaving
// animation (features.css); this only measures the sheets, notes which is on top for the rail and the
// panels, and lets a sheet's scene start when it comes into view.
export default function Deck({ items, label, children }: { items: DeckItem[]; label: string; children: ReactNode }) {
  const deck = useRef<HTMLDivElement>(null);
  const [onTop, setOnTop] = useState<readonly string[]>([]);

  useEffect(() => {
    const root = deck.current;
    if (!root) return;
    let sheets: HTMLElement[] = [];
    let onScreen: IntersectionObserver | undefined;

    // Two sheets that share a row on wide screens are one sticky box there and two on phones
    const pinned = () =>
      [...root.querySelectorAll<HTMLElement>("[data-ids]")].filter((el) => {
        const { position, display } = getComputedStyle(el);
        return position === "sticky" && display !== "contents";
      });

    const layout = () => {
      const now = pinned();
      if (now.length !== sheets.length || now.some((el, i) => el !== sheets[i])) {
        sheets = now;
        const seen = new Set<Element>();
        onScreen?.disconnect();
        onScreen = new IntersectionObserver(
          (entries) => {
            for (const e of entries) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target);
            // Sheets lie on each other, so the one on top is the last one in view
            const top = sheets.findLast((el) => seen.has(el));
            setOnTop(top ? idsOf(top) : []);
          },
          { rootMargin: "0px 0px -55% 0px" },
        );
        sheets.forEach((el) => onScreen?.observe(el));
      }
      let y = 0;
      for (const el of sheets) {
        const h = el.offsetHeight;
        el.style.setProperty("--h", `${h}px`);
        for (const id of idsOf(el)) document.getElementById(id)?.style.setProperty("top", `${Math.round(y - HEAD)}px`);
        y += h + GAP;
      }
    };

    const enter = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.live = "";
          enter.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    root.querySelectorAll(".ft-sheet").forEach((el) => enter.observe(el));

    const sizes = new ResizeObserver(layout);
    root.querySelectorAll(".ft-sheet").forEach((el) => sizes.observe(el));
    window.addEventListener("resize", layout);
    layout();
    // The browser looked for the address's #feature before the sheets had their places, and the fonts can
    // still move them. Until `data-ready` the page does not scroll smoothly (features.css): the browser
    // would still be on its way and add the rest of it to this jump.
    const wanted = location.hash.length > 1 && root.querySelector(`[id="${CSS.escape(location.hash.slice(1))}"]`);
    if (wanted) {
      wanted.scrollIntoView({ behavior: "instant" });
      const here = scrollY;
      document.fonts.ready.then(() => {
        if (scrollY !== here) return; // the visitor has moved on
        layout();
        wanted.scrollIntoView({ behavior: "instant" });
      });
    }
    root.dataset.ready = "";

    return () => {
      sizes.disconnect();
      enter.disconnect();
      onScreen?.disconnect();
      window.removeEventListener("resize", layout);
    };
  }, []);

  const first = items.findIndex((it) => it.id === onTop[0]);
  const last = first + Math.max(0, onTop.length - 1);

  return (
    <OnScreen value={onTop}>
      <div ref={deck} className="ft-deck">
        {items.map((it) => (
          <span key={it.id} id={it.id} className="absolute top-0" />
        ))}
        {children}
      </div>

      <nav aria-label={label} inert={first < 0} data-on={first < 0 ? undefined : ""} data-two={last > first ? "" : undefined} className="ft-rail glass [--glass-fill:0.9]" style={{ "--first": Math.max(0, first), "--last": Math.max(0, last) } as CSSProperties}>
        <span className="ft-rail-pill" />
        <span className="ft-rail-pill ft-rail-pill-2" />
        {items.map((it, i) => (
          <a key={it.id} href={`#${it.id}`} aria-label={it.tag} title={it.tag} aria-current={i >= first && i <= last && first >= 0 ? "true" : undefined}>
            <Icon path={it.icon} className="size-5" />
          </a>
        ))}
      </nav>
    </OnScreen>
  );
}
