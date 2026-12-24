"use client";

import { useState, type CSSProperties } from "react";
import type { Dict, Lang } from "../../_i18n/dict";
import { Segments } from "./controls";
import { HIJRI_MONTHS } from "./data";
import { hijri, MoonPhase } from "./hijri";
import { useToday } from "./live";

function Month({ t, lang }: { t: Dict["features"]["live"]["tools"]; lang: Lang }) {
  const [offset, setOffset] = useState(0);
  const today = useToday();
  const now = hijri(today + offset);
  const first = today - now.day + 1;
  const length = hijri(first + 29 + offset).month === now.month ? 30 : 29;
  const month = HIJRI_MONTHS[now.month - 1];
  const greg = new Intl.DateTimeFormat(lang === "ur" ? "ur-u-nu-latn" : "en", { timeZone: "UTC", day: "numeric", month: "short" });

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display text-2xl">
          {lang === "ur" ? month.ur : month.en} <span className="tabular-nums">{now.year}</span>
        </p>
        <p className="text-sm text-mint">
          <bdi>{greg.format(first * 864e5)}</bdi> – <bdi>{greg.format((first + length - 1) * 864e5)}</bdi>
        </p>
      </div>
      <ul className="mt-2 grid grid-cols-7 text-center text-xs text-mint" aria-hidden>
        {t.days.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <ol className="ft-month mt-1 grid grid-cols-7 gap-y-0.5 text-center">
        {Array.from({ length }, (_, i) => {
          const isToday = i + 1 === now.day;
          return (
            <li key={i} aria-current={isToday ? "date" : undefined} style={i ? undefined : { gridColumnStart: new Date(first * 864e5).getUTCDay() + 1 }}>
              <span className="ft-act ft-night" style={{ "--at": `${i * 0.025}s` } as CSSProperties}>
                <MoonPhase day={i + 1} />
                <span className="tabular-nums">{i + 1}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-mint">{t.moon}</p>
        <Segments
          label={t.moon}
          options={[-2, -1, 0, 1, 2].map((n) => ({ value: n, label: <bdi>{n > 0 ? `+${n}` : n < 0 ? `−${-n}` : 0}</bdi> }))}
          value={offset}
          onChange={setOffset}
          className="ft-seg-dark w-48 shrink-0"
        />
      </div>
    </div>
  );
}

const NISAB = 87.48; // grams of gold: 7.5 tola of 11.664 g, as in the app's calculator
const MOST = 200;
// Ten bars of 20 g piled on the pan, four to the first row
const BARS = [4, 3, 2, 1].flatMap((n, row) => Array.from({ length: n }, (_, i) => [(i - n / 2) * 25, 79 - row * 11]));

// Your gold against the nisab, on a pair of scales. Zakat is one part in forty.
function Scales({ t }: { t: Dict["features"]["live"]["tools"] }) {
  const [gold, setGold] = useState(100);
  const due = gold >= NISAB;
  const tilt = Math.max(-13, Math.min(13, (NISAB - gold) * 0.4));
  const zakat = Math.round((gold / 40) * 100) / 100;
  return (
    <div>
      <div dir="ltr" className="ft-scales" aria-hidden>
        <span className="ft-scales-post" />
        <span className="ft-beam" style={{ transform: `rotate(${tilt.toFixed(2)}deg)` }}>
          {[0, 1].map((side) => (
            <span key={side} className="ft-pan" data-side={side} style={{ transform: `rotate(${(-tilt).toFixed(2)}deg)` }}>
              <svg viewBox="0 0 120 112" className="absolute -left-[60px] top-0 w-[120px]" aria-hidden>
                <path d="M60 0 5 90M60 0l55 90" stroke="#ddf3ec" strokeOpacity=".6" strokeWidth="1.5" fill="none" />
                <path d="M2 90h116c-6 14-28 20-58 20S8 104 2 90Z" fill="#ddf3ec" />
              </svg>
              {side === 0 ? (
                BARS.map(([x, y], i) => <span key={i} className="ft-bar" data-on={gold > i * 20 ? "" : undefined} style={{ left: x, top: y }} />)
              ) : (
                <span className="ft-weight tabular-nums">{NISAB}</span>
              )}
            </span>
          ))}
        </span>
      </div>
      <label className="mt-2 block">
        <span className="flex items-baseline justify-between">
          <span className="text-sm text-mint">{t.gold}</span>
          <span className="font-display text-2xl tabular-nums">
            {gold} {t.gram}
          </span>
        </span>
        <input type="range" name="gold" min={0} max={MOST} value={gold} onChange={(e) => setGold(Number(e.target.value))} className="ft-range mt-1 w-full" />
      </label>
      <p aria-live="polite" className="mt-3 flex min-h-14 items-center justify-between gap-4 rounded-2xl glass-dark px-4 py-2">
        <span>
          <span className="block font-semibold">{due ? t.due : t.below}</span>
          <span className="block text-sm text-mint">
            {due ? t.note : <>{t.nisab} <bdi className="tabular-nums">{NISAB} {t.gram}</bdi></>}
          </span>
        </span>
        {due && (
          <span className="shrink-0 font-display text-3xl text-gold tabular-nums">
            {zakat} {t.gram}
          </span>
        )}
      </p>
    </div>
  );
}

export default function Tools({ t, lang, label }: { t: Dict["features"]["live"]["tools"]; lang: Lang; label: string }) {
  const [tab, setTab] = useState(0);
  return (
    <div className="flex flex-col gap-3">
      <Segments label={label} options={t.tabs.map((name, i) => ({ value: i, label: name }))} value={tab} onChange={setTab} className="ft-seg-dark ft-tabs" />
      <div key={tab} className="ft-swap">{tab ? <Scales t={t} /> : <Month t={t} lang={lang} />}</div>
    </div>
  );
}
