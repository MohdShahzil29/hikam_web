"use client";

import { useRef, useState, type PointerEvent } from "react";
import { mdiBedOutline, mdiChevronLeft, mdiChevronRight, mdiHomeExportOutline, mdiMosque, mdiSilverwareForkKnife, mdiWeatherSunsetUp } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { Segments } from "./controls";
import { DUAS } from "./data";
import { TARJUMA, type Tarjuma } from "./quran";

const ICONS = [mdiWeatherSunsetUp, mdiHomeExportOutline, mdiSilverwareForkKnife, mdiMosque, mdiBedOutline];

// A pack of duas: the front card is thrown to the side and the next one comes up. The card's place in
// the pack is all that changes, so the browser can move them on its own.
export default function Duas({ t, lang }: { t: Dict["features"]["live"]["duas"]; lang: Lang }) {
  const [at, setAt] = useState(0);
  const [tarjuma, setTarjuma] = useState<Tarjuma>(lang);
  const front = useRef<HTMLElement | null>(null);
  const start = useRef<number | null>(null);
  const go = (by: number) => setAt((n) => (n + by + DUAS.length) % DUAS.length);

  const pull = (e: PointerEvent) => {
    if (start.current === null || !front.current) return;
    const x = e.clientX - start.current;
    front.current.style.transform = `translateX(${x}px) rotate(${x / 24}deg)`;
  };
  const drop = (e: PointerEvent) => {
    if (start.current === null || !front.current) return;
    const x = e.clientX - start.current;
    start.current = null;
    front.current.style.transform = "";
    delete front.current.dataset.drag;
    if (Math.abs(x) > 60) go(1);
  };

  return (
    <div className="flex flex-col gap-3">
      <Segments label={t.language} options={[...TARJUMA]} value={tarjuma} onChange={setTarjuma} />
      <div className="ft-pack">
        {DUAS.map((dua, i) => {
          const place = (i - at + DUAS.length) % DUAS.length;
          return (
            <article
              key={dua.id}
              ref={place === 0 ? front : undefined}
              data-place={place}
              aria-hidden={place > 0}
              onPointerDown={(e) => {
                if (place || e.button) return;
                start.current = e.clientX;
                e.currentTarget.dataset.drag = "";
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={pull}
              onPointerUp={drop}
              onPointerCancel={drop}
              className="ft-dua glass [--glass-fill:0.84]"
            >
              <p dir={tarjuma === "ur" ? "rtl" : "ltr"} lang={tarjuma === "roman" ? "ur-Latn" : tarjuma} className="flex items-center gap-2 text-sm font-semibold text-green-deep">
                <Icon path={ICONS[i]} className="size-5" />
                {dua.title[tarjuma]}
              </p>
              <p lang="ar" dir="rtl" className="my-auto text-center font-arabic text-2xl leading-[1.9] text-balance">
                {dua.arabic}
              </p>
              <p dir={tarjuma === "ur" ? "rtl" : "ltr"} lang={tarjuma === "roman" ? "ur-Latn" : tarjuma} className="text-center text-sm text-balance">
                {dua.meaning[tarjuma]}
              </p>
            </article>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="ft-press grid size-10 place-items-center max-sm:hidden rounded-full glass text-green-deep">
          <Icon path={mdiChevronLeft} className="size-6 rtl:-scale-x-100" />
        </button>
        <div className="flex gap-1.5 max-sm:flex-1 max-sm:justify-between">
          {DUAS.map((dua, i) => (
            <button
              key={dua.id}
              type="button"
              aria-pressed={i === at}
              aria-label={dua.title[lang]}
              title={dua.title[lang]}
              onClick={() => setAt(i)}
              className={`ft-press grid size-11 place-items-center rounded-full transition-colors sm:size-10 duration-200 ${i === at ? "ft-lit text-white" : "glass text-green-deep"}`}
            >
              <Icon path={ICONS[i]} className="size-5" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label={t.next} className="ft-press grid size-10 place-items-center max-sm:hidden rounded-full glass text-green-deep">
          <Icon path={mdiChevronRight} className="size-6 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  );
}
