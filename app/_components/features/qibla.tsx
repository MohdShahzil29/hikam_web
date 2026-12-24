"use client";

import { memo, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import { mdiCheck, mdiNavigation } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { CityPicker } from "./controls";
import { useCity } from "./live";
import { qiblaFrom } from "./times";

const NEAR = 6; // degrees that count as facing it
const half = (deg: number) => ((((deg % 360) + 540) % 360) - 180); // −180 to 180

const Dial = memo(function Dial() {
  return (
    <svg viewBox="-100 -100 200 200" className="absolute inset-0 size-full" fill="none" aria-hidden>
      <circle r="97" fill="#f0faf6" stroke="#fff" strokeWidth="2" />
      <circle r="88" pathLength="720" stroke="#2e9e7a" strokeOpacity=".5" strokeWidth="5" strokeDasharray="1.4 8.6" strokeDashoffset=".7" />
      <circle r="87" pathLength="720" stroke="#1f7a5c" strokeWidth="8" strokeDasharray="3 57" strokeDashoffset="1.5" />
      <g fill="#0b1f26" fontSize="12" fontWeight="700" textAnchor="middle">
        {["N", "E", "S", "W"].map((l, i) => (
          <text key={l} transform={`rotate(${i * 90}) translate(0 -53)`} fill={i ? undefined : "#1f7a5c"}>
            {l}
          </text>
        ))}
      </g>
    </svg>
  );
});

// A phone that can tell which way it points. iPhones ask first, and only inside a tap.
type Heading = DeviceOrientationEvent & { webkitCompassHeading?: number };
type Asks = { requestPermission?: () => Promise<string> };
const hasCompass = () => matchMedia("(pointer: coarse)").matches && "DeviceOrientationEvent" in window && isSecureContext;
const never = () => () => {};

// The app's Qibla dial for the chosen city. Turn it by hand, or let the phone turn it.
export default function Qibla({ t, city: cityLabel, lang }: { t: Dict["features"]["live"]["qibla"]; city: string; lang: Lang }) {
  const bearing = qiblaFrom(useCity());
  const [away, setAway] = useState(-58); // how far the Kaaba is from straight ahead
  const [dragging, setDragging] = useState(false);
  const [sensing, setSensing] = useState(false);
  const canSense = useSyncExternalStore(never, hasCompass, () => false);
  const dial = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const found = Math.abs(half(away)) <= NEAR;
  const still = { "data-drag": dragging || sensing ? "" : undefined }; // it follows the hand or the phone as it is

  useEffect(() => {
    if (!sensing) return;
    const turn = (e: Heading) => {
      const heading = e.webkitCompassHeading ?? (e.absolute && e.alpha !== null ? 360 - e.alpha : null);
      if (heading !== null) setAway((old) => old + half(bearing - heading - old));
    };
    const name = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
    window.addEventListener(name, turn as EventListener);
    return () => window.removeEventListener(name, turn as EventListener);
  }, [sensing, bearing]);
  useEffect(() => {
    if (found && (dragging || sensing)) navigator.vibrate?.(30);
  }, [found, dragging, sensing]);

  const angle = (e: PointerEvent) => {
    const box = dial.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
  };
  const drop = () => {
    setDragging(false);
    if (found) setAway((a) => a - half(a)); // settle on it
  };
  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
    if (!by) return;
    e.preventDefault();
    setAway((a) => a + by);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
      <div
        ref={dial}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={t.dial}
        aria-valuemin={-180}
        aria-valuemax={180}
        aria-valuenow={Math.round(half(away))}
        aria-valuetext={found ? t.found : t.turn}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          last.current = angle(e);
          setSensing(false);
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const now = angle(e);
          const by = half(now - last.current);
          last.current = now;
          setAway((a) => a + by);
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        className="ft-compass"
        data-found={found ? "" : undefined}
      >
        <div className="ft-act ft-settle">
          <div className="ft-needle" {...still} style={{ transform: `rotate(${(away - bearing).toFixed(2)}deg)` }}>
            <Dial />
          </div>
        </div>
        <span className="ft-compass-glass" />
        {/* The Kaaba rides on the glass */}
        <div className="ft-act ft-settle">
          <div className="ft-needle" {...still} style={{ transform: `rotate(${away.toFixed(2)}deg)` }}>
            <span className="ft-kaaba">
              <svg viewBox="0 0 24 24" className="ft-upright size-6" style={{ transform: `rotate(${(-away).toFixed(2)}deg)` }} aria-hidden>
                <path d="M4 5h16v15H4z" fill="#0b1f26" />
                <path d="M4 8.5h16v2.5H4z" fill="#e2b95b" />
              </svg>
            </span>
          </div>
        </div>
        <span className="ft-compass-heart glass" />
        <span className="ft-compass-heart ft-compass-found" />
        <Icon path={mdiNavigation} className={`relative size-14 transition-colors duration-200 ${found ? "text-white" : "text-ink"}`} />
      </div>

      <div className="flex min-w-36 flex-1 flex-wrap items-center gap-x-4 gap-y-2 lg:flex-col lg:items-start">
        <p>
          <span className="block font-display text-5xl leading-none tabular-nums">{Math.round(bearing)}°</span>
          <span className="text-teal">{t.from}</span>
        </p>
        <CityPicker id="qibla-city" lang={lang} label={cityLabel} className="glass text-green-deep" />
        <p role="status" className="flex items-center gap-1.5 text-sm font-semibold text-green-deep">
          {found && <Icon path={mdiCheck} className="size-5" />}
          {found ? t.found : t.turn}
        </p>
        {canSense && !sensing && (
          <button
            type="button"
            onClick={async () => {
              const ask = (DeviceOrientationEvent as unknown as Asks).requestPermission;
              if (!ask || (await ask().catch(() => "denied")) === "granted") setSensing(true);
            }}
            className="ft-press rounded-full bg-green-deep px-4 py-2 text-sm font-semibold text-white"
          >
            {t.phone}
          </button>
        )}
      </div>
    </div>
  );
}
