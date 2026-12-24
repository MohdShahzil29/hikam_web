"use client";

import { memo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import {
  mdiBellOffOutline,
  mdiBellRing,
  mdiWeatherNight,
  mdiWeatherPartlyCloudy,
  mdiWeatherSunsetDown,
  mdiWeatherSunsetUp,
  mdiWhiteBalanceSunny,
} from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { FarSkyline, Moon, Stars } from "../skyline";
import { CityPicker, Countdown, countdown } from "./controls";
import { useCity, useMinute } from "./live";
import { cityDay, nextPrayer, PRAYERS, type Moment } from "./times";

const DAY = 24 * 60;
const ICONS = [mdiWeatherSunsetUp, mdiWhiteBalanceSunny, mdiWhiteBalanceSunny, mdiWeatherPartlyCloudy, mdiWeatherSunsetDown, mdiWeatherNight];
// The sky at each of the six, from the top down to the horizon, in the colours of the home page's day
const SKIES = [
  "#0f3b47, #1b6156 50%, #3dbf95 88%, #f3ead3",
  "#12564b, #217559 50%, #3dbf95 86%, #ddf3ec",
  "#145c4a, #217559 50%, #3dbf95 88%, #ddf3ec",
  "#114a4b, #2b6f5c 50%, #a9a463 88%, #f3ead3",
  "#0d2f3a, #27494c 48%, #a5742a 88%, #e2b95b",
  "#06141a, #0b1f26 45%, #0f3b47 80%, #1b5a5a",
];

// Noon at the top of the dial, midnight at the bottom
const turnOf = (min: number) => (min / DAY) * 360 - 180;
const onRing = (min: number, r: number) => {
  const a = (turnOf(min) * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)].map((n) => +n.toFixed(2));
};
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = onRing(from, r);
  const [x2, y2] = onRing(to, r);
  return `M${x1} ${y1}A${r} ${r} 0 ${(to - from + DAY) % DAY > DAY / 2 ? 1 : 0} 1 ${x2} ${y2}`;
};
const two = (n: number) => String(Math.floor(n)).padStart(2, "0");
const clock = (min: number) => `${two((min / 60) % 24)}:${two(min % 60)}`;

// The face of the 24-hour dial: the hours, the light of the day from sunrise to Maghrib and a mark for
// each prayer. It only changes with the city and the date.
const Face = memo(function Face({ moments, names }: { moments: Moment[]; names: string[] }) {
  return (
    <>
      <svg viewBox="-250 -250 500 500" className="absolute inset-0 size-full" fill="none" aria-hidden>
        <defs>
          <linearGradient id="ft-dome" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff" stopOpacity=".2" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".03" />
            <stop offset="1" stopColor="#fff" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <circle r="216" fill="#0b1f26" fillOpacity=".22" />
        <circle r="181" fill="url(#ft-dome)" stroke="#fff" strokeOpacity=".18" />
        <circle r="190" stroke="#fff" strokeOpacity=".16" strokeWidth="16" />
        <path d={arc(moments[1].min, moments[4].min, 190)} stroke="#f3ead3" strokeWidth="16" strokeLinecap="round" />
        <circle r="166" pathLength="960" stroke="#fff" strokeOpacity=".45" strokeWidth="8" strokeDasharray="1.6 8.4" strokeDashoffset=".8" />
        <circle r="163" pathLength="240" stroke="#fff" strokeOpacity=".9" strokeWidth="14" strokeDasharray=".6 9.4" strokeDashoffset=".3" />
        <g fill="#fff" fontSize="13" fontWeight="600" textAnchor="middle" className="tabular-nums">
          {[0, 6, 12, 18].map((h) => {
            const [x, y] = onRing(h * 60, 140);
            return (
              <text key={h} x={x} y={y + 4.5}>
                {h}
              </text>
            );
          })}
        </g>
        {moments.map((m, i) => {
          const [x, y] = onRing(m.min, 190);
          return i === 1 ? null : <circle key={i} cx={x} cy={y} r="6" fill="#fff" stroke="#0f3b47" strokeWidth="3" />;
        })}
      </svg>
      {moments.map((m, i) => {
        const [x, y] = onRing(m.min, 210);
        // Outside the ring, whichever side it is on
        return i === 1 ? null : (
          <span key={i} className="ft-dial-name" style={{ left: `${50 + x / 5}%`, top: `${50 + y / 5}%`, transform: `translate(${((x / 210) * 50 - 50).toFixed(1)}%, ${((y / 210) * 50 - 50).toFixed(1)}%)` }}>
            {names[i]}
          </span>
        );
      })}
    </>
  );
});

// A week in the prayer tracker, five prayers to a day: 0 jamaat, 1 on time, 2 qaza
const WEEK = ["00000", "01000", "00100", "20000", "00001", "00000", "0010"];
const MARKS = ["bg-green-light", "bg-mint", "bg-gold"];

function Week({ t }: { t: Dict["features"]["live"]["namaz"] }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[20px] glass-dark px-4 py-3">
      <div>
        <p className="font-semibold">{t.week}</p>
        <ul className="mt-1 text-sm text-mint [@media(max-height:760px)]:lg:rtl:flex [@media(max-height:760px)]:lg:rtl:gap-4">
          {t.marks.map((mark, i) => (
            <li key={mark} className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${MARKS[i]}`} />
              {mark}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex gap-3" aria-hidden>
        {WEEK.map((day, d) => (
          <div key={d} className="flex flex-col gap-1.5">
            {[0, 1, 2, 3, 4].map((p) => (
              <span key={p} className={`size-3 rounded-full ${p < day.length ? "" : "ring-1 ring-white/50 ring-inset"}`}>
                {p < day.length && <span className={`ft-act ft-tick-in block size-full rounded-full ${MARKS[+day[p]]}`} style={{ "--at": `${0.2 + d * 0.07 + p * 0.04}s` } as CSSProperties} />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Namaz({ t, names, city: cityLabel, lang, children }: { t: Dict["features"]["live"]["namaz"]; names: string[]; city: string; lang: Lang; children: ReactNode }) {
  const city = useCity();
  const dial = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null); // a time of day the visitor turned to
  const [dragging, setDragging] = useState(false);
  const [alarms, setAlarms] = useState<readonly boolean[]>([true, false, true, true, true, true]);

  const { moments, min: live, fajr } = cityDay(city, useMinute());
  const min = picked ?? live;
  const current = (moments.findLastIndex((m) => min >= m.min) + 6) % 6; // before Fajr it is still Isha
  const { i: next, moment: coming } = nextPrayer(moments, fajr, min);
  const dark = min < moments[1].min || min >= moments[4].min;

  const follow = (e: PointerEvent) => {
    const box = dial.current!.getBoundingClientRect();
    const a = (Math.atan2(e.clientX - box.left - box.width / 2, box.top + box.height / 2 - e.clientY) * 180) / Math.PI;
    setPicked((((a + 180) / 360) * DAY + DAY) % DAY);
  };
  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10, PageUp: 60, PageDown: -60 }[e.key];
    if (!by) return;
    e.preventDefault();
    setPicked((min + by + DAY) % DAY);
  };

  // `white` is the copy seen only through the green pill
  const cells = (white: boolean) =>
    PRAYERS.map((p, i) => (
      <div key={p} className="flex flex-col items-center py-2">
        <button
          type="button"
          tabIndex={white ? -1 : undefined}
          aria-pressed={white ? undefined : i === current}
          onClick={() => setPicked(Math.ceil(moments[i].min))}
          className="flex flex-col items-center gap-0.5 rounded-xl px-1"
        >
          <Icon path={ICONS[i]} className="size-5" />
          <span className="text-xs font-semibold">{names[i]}</span>
          <span className="text-xs tabular-nums">{moments[i].label}</span>
        </button>
        {i === 1 ? (
          <span className="h-8" />
        ) : (
          <button
            type="button"
            tabIndex={white ? -1 : undefined}
            role={white ? undefined : "switch"}
            aria-checked={white ? undefined : alarms[i]}
            aria-label={white ? undefined : `${t.alarm}, ${names[i]}`}
            onClick={() => setAlarms(alarms.map((on, k) => (k === i ? !on : on)))}
            className={`ft-press grid size-8 place-items-center rounded-full ${white ? "" : alarms[i] ? "ft-alarm-on" : "opacity-70"}`}
          >
            <span key={String(alarms[i])} className={alarms[i] ? "ft-ring" : undefined}>
              <Icon path={alarms[i] ? mdiBellRing : mdiBellOffOutline} className="size-4.5" />
            </span>
          </button>
        )}
      </div>
    ));

  return (
    <>
      {SKIES.map((sky, i) => (
        <div key={i} className="ft-sky" data-on={i === current ? "" : undefined} style={{ backgroundImage: `linear-gradient(${sky})` }} />
      ))}
      <div className="ft-sky" data-on={dark ? "" : undefined}>
        <div className="absolute end-0 bottom-0 h-[44%] w-full lg:h-full lg:w-[56%]">
          <Stars className="opacity-80" />
        </div>
      </div>
      <div className="ft-sky" data-on="">
        <FarSkyline className="text-[#0f3b47] opacity-60 max-lg:hidden" />
      </div>

      <div className="ft-split relative text-white">
        <div className="flex flex-col justify-between gap-4 [@media(max-height:760px)]:lg:gap-3">
          {children}
          <Week t={t} />
          <div className="ft-strip" data-dark={dark ? "" : undefined}>
            <span className="glass" />
            <span className="glass-dark" />
            <div className="relative grid grid-cols-6">{cells(false)}</div>
            <div aria-hidden className="ft-window" style={{ "--i": current } as CSSProperties}>
              <div className="ft-window-row grid grid-cols-6 text-white">{cells(true)}</div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-center gap-3">
          <div ref={dial} className="ft-dial relative" dir="ltr">
            <Face moments={moments} names={names} />
            <div className="ft-dial-middle">
              <span className="text-sm">{t.next}</span>
              <span key={next} className="ft-swap font-display text-4xl leading-tight lg:text-5xl rtl:text-3xl rtl:leading-[1.9] lg:rtl:text-4xl lg:rtl:leading-[1.9]">{names[next]}</span>
              <span className="text-lg font-semibold tabular-nums">{coming.label}</span>
              <span className="text-sm tabular-nums">
                − {picked === null ? <Countdown to={coming.at} /> : countdown(((moments[next].min - min + DAY) % DAY) * 6e4)}
              </span>
            </div>
            <div className="ft-arm" data-drag={dragging ? "" : undefined} style={{ transform: `rotate(${turnOf(min).toFixed(2)}deg)` }}>
              <div
                role="slider"
                tabIndex={0}
                aria-label={t.sun}
                aria-valuemin={0}
                aria-valuemax={DAY - 1}
                aria-valuenow={Math.floor(min)}
                aria-valuetext={clock(min)}
                onKeyDown={onKey}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragging(true);
                }}
                onPointerMove={(e) => dragging && follow(e)}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
                className="ft-sun"
              >
                <span className="ft-sun-face" data-on={dark ? undefined : ""} />
                <span className="ft-moon-face" data-on={dark ? "" : undefined}>
                  <Moon className="size-full" />
                </span>
              </div>
            </div>
          </div>
          <div className="flex h-9 items-center gap-2 text-sm">
            <CityPicker id="namaz-city" lang={lang} label={cityLabel} className="glass-dark" />
            {picked === null ? (
              <span className="px-2">{t.drag[dark ? 1 : 0]}</span>
            ) : (
              <button type="button" onClick={() => setPicked(null)} className="ft-press h-9 rounded-full bg-white px-4 font-semibold text-teal">
                <span className="tabular-nums">{clock(min)}</span> · {t.now}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
