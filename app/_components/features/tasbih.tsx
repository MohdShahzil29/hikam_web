"use client";

import { useState } from "react";
import { mdiGestureTap, mdiRestart } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { DHIKR } from "./data";

const BEADS = 33;
const SLOTS = BEADS + 1; // the beads and the imam, the long one with the tassel
const SPACE = 26; // degrees left open where the beads are passed
const STEP = (360 - SPACE) / SLOTS;

// A string of 33 beads. A tap passes one across the gap at the bottom and turns the string to bring the
// next one up; `passed` counts everything that has gone by, the imam included, so the string only ever
// turns forward.
export default function Tasbih({ t, lang }: { t: Dict["features"]["live"]["tasbih"]; lang: Lang }) {
  const [passed, setPassed] = useState(0);
  const [dhikr, setDhikr] = useState(0);
  const count = passed % SLOTS;
  const rounds = Math.floor((passed + 1) / SLOTS);

  const tap = () => {
    const next = passed + (count === BEADS ? 2 : 1); // past the imam into a new round
    setPassed(next);
    navigator.vibrate?.(next % SLOTS === BEADS ? [40, 60, 80] : 12);
  };
  const turn = -passed * STEP;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
      <button type="button" onClick={tap} className="ft-tasbih" data-used={passed > 0 ? "" : undefined} dir="ltr">
        <span className="ft-act ft-wind">
          <span className="ft-string" style={{ transform: `rotate(${turn.toFixed(3)}deg)` }}>
            {Array.from({ length: SLOTS }, (_, k) => {
              const gone = passed > k ? Math.floor((passed - k - 1) / SLOTS) + 1 : 0;
              const angle = k * STEP + STEP / 2 + SPACE / 2 - gone * SPACE;
              return (
                <span key={k} className="ft-bead-at" style={{ transform: `rotate(${angle.toFixed(3)}deg)` }}>
                  {k < BEADS ? (
                    <span className="ft-bead" data-on={k < count ? "" : undefined} />
                  ) : (
                    <span className="ft-imam" style={{ transform: `rotate(${(-angle - turn).toFixed(3)}deg)` }}>
                      <svg viewBox="0 0 24 60" aria-hidden>
                        <path d="M12 0c5 4 6 9 6 13s-3 8-6 8-6-4-6-8 1-9 6-13Z" fill="#0f3b47" />
                        <path d="M8 21h8l1 5H7Z" fill="#1f7a5c" />
                        <path d="M7.5 26 5 58M10 26 9 60M12 26v34M14 26l1 34M16.5 26 19 58" stroke="#1f7a5c" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  )}
                </span>
              );
            })}
          </span>
        </span>
        <span className="relative flex flex-col items-center">
          <span className="sr-only">{t.tap}</span>
          <span lang="ar" dir="rtl" className="font-arabic text-2xl leading-10 text-green-deep">
            {DHIKR[dhikr].ar}
          </span>
          <span key={passed} aria-live="polite" className="ft-count text-6xl leading-none font-semibold tabular-nums">
            {count}
          </span>
          <span className="mt-1 text-sm text-teal" dir={lang === "ur" ? "rtl" : "ltr"}>
            {t.of}
          </span>
        </span>
      </button>

      <div className="flex min-w-40 flex-1 flex-col gap-2">
        {DHIKR.map((d, i) => (
          <button
            key={d.roman}
            type="button"
            aria-pressed={i === dhikr}
            onClick={() => setDhikr(i)}
            className={`ft-press rounded-2xl px-3.5 py-2 text-start transition-colors duration-200 ${i === dhikr ? "ft-lit text-white" : "glass text-ink"}`}
          >
            <span className="block text-sm font-semibold" lang="ur-Latn">
              <bdi>{d.roman}</bdi>
            </span>
            <span className={`block text-xs ${i === dhikr ? "text-mint" : "text-teal"}`}>{d[lang]}</span>
          </button>
        ))}
        <p className="flex items-center gap-4 px-1 text-sm text-teal">
          <span>
            {t.rounds} <b className="font-semibold text-ink tabular-nums">{rounds}</b>
          </span>
          <span>
            {t.total} <b className="font-semibold text-ink tabular-nums">{passed - Math.floor(passed / SLOTS)}</b>
          </span>
          {passed > 0 && (
            <button type="button" onClick={() => setPassed(0)} aria-label={t.reset} title={t.reset} className="ft-press ms-auto grid size-8 place-items-center rounded-full bg-mint text-green-deep">
              <Icon path={mdiRestart} className="size-5" />
            </button>
          )}
        </p>
        <p className="flex items-center gap-1.5 px-1 text-sm font-semibold text-green-deep">
          <Icon path={mdiGestureTap} className="size-5" />
          {t.tap}
        </p>
      </div>
    </div>
  );
}
