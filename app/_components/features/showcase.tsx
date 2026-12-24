"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { mdiArrowDown, mdiCheck, mdiNavigation, mdiWeatherSunsetUp } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import { PhoneFrame } from "../android-phone";
import Icon from "../icon";
import { Countdown } from "./controls";
import { ANSWERS, DUAS, HIJRI_MONTHS } from "./data";
import { hijri, MoonPhase } from "./hijri";
import { useCity, useMinute, useToday } from "./live";
import { cityDay, nextPrayer, qiblaFrom } from "./times";

export type ShowItem = { id: string; icon: string; screen: string; tag: string; title: string };
type Live = Dict["features"]["live"];

// What a feature's pane shows of it on wide screens. The times, the date and the Qibla are the real
// ones, now, for the visitor's city.

function NextNamaz({ names }: { names: string[] }) {
  const { moments, fajr, min } = cityDay(useCity(), useMinute());
  const next = nextPrayer(moments, fajr, min);
  return (
    <span>
      <span className="ft-big">{names[next.i]}</span>
      <span className="ft-small tabular-nums">
        − <Countdown to={next.moment.at} />
      </span>
    </span>
  );
}

function QiblaNow({ from }: { from: string }) {
  const bearing = Math.round(qiblaFrom(useCity()));
  return (
    <>
      <span>
        <span className="ft-big tabular-nums">{bearing}°</span>
        <span className="ft-small">{from}</span>
      </span>
      <span className="ms-auto" style={{ transform: `rotate(${bearing}deg)` }}>
        <Icon path={mdiNavigation} className="size-9" />
      </span>
    </>
  );
}

function MoonTonight({ lang }: { lang: Lang }) {
  const { day, month, year } = hijri(useToday());
  return (
    <>
      <MoonPhase day={day} className="size-10 shrink-0" />
      <span className="min-w-0">
        <span className="block text-[15px] leading-5 font-semibold text-balance rtl:leading-7">
          {day} {HIJRI_MONTHS[month - 1][lang]}
        </span>
        <span className="ft-small tabular-nums">{year}</span>
      </span>
    </>
  );
}

const SPINES = ["razawiya", "razawiya", "razawiya", "razawiya", "bahar", "bahar", "tajush", "faiz", "mustafawiyyah"];

function Peek({ id, t, lang }: { id: string; t: Live; lang: Lang }): ReactNode {
  const asked = ANSWERS[lang === "ur" ? 2 : 1];
  switch (id) {
    case "namaz":
      return <NextNamaz names={t.times} />;
    case "quran":
      return (
        <span>
          <span className="ft-big">{t.quran.surah}</span>
          <span className="ft-small">{t.quran.qaris[0]}</span>
        </span>
      );
    case "ask":
      return (
        <span className="min-w-0">
          <span className={`block truncate leading-6 font-semibold ${lang === "ur" ? "font-arabic text-[15px] leading-8" : "text-sm"}`}>{asked.q}</span>
          <span className="ft-small">
            <Icon path={mdiCheck} className="me-1 inline size-4 align-text-bottom" />
            <bdi>{lang === "ur" ? asked.refs[0].atUr : asked.refs[0].at}</bdi>
          </span>
        </span>
      );
    case "fatawa":
      return (
        <span className="ft-row" dir="ltr">
          {SPINES.map((book, i) => (
            <span key={i} className="ft-spine" data-book={book} />
          ))}
        </span>
      );
    case "qibla":
      return <QiblaNow from={t.qibla.from} />;
    case "duas":
      return (
        <span className="ft-mini-pack">
          <Icon path={mdiWeatherSunsetUp} className="size-5 shrink-0 text-green-deep" />
          <span className="truncate">{DUAS[0].title[lang]}</span>
        </span>
      );
    case "tasbih":
      return (
        <span className="ft-string-of" dir="ltr">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="ft-bead" data-on={i < 4 ? "" : undefined} />
          ))}
        </span>
      );
    default:
      return <MoonTonight lang={lang} />;
  }
}

// The page's opening: the app in the middle, and over its edges a pane of glass for each feature.
// Choosing one slides its screen into the phone; a swipe on the phone goes to the next.
export default function Showcase({ items, t, lang, children }: { items: ShowItem[]; t: Live; lang: Lang; children: ReactNode }) {
  const [at, setAt] = useState(0);
  const panes = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const from = useRef<number | null>(null);
  const item = items[at];
  const place = `translateX(${-at * 100}%)`;

  // Two columns of four: up and down within one, left and right to the other
  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 4, ArrowLeft: 4 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (at + by + 8) % 8;
    setAt(next);
    (panes.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  // The film follows the finger and lets go to the screen it was pushed to
  const pull = (e: PointerEvent) => {
    if (from.current === null || !film.current) return;
    film.current.style.transform = `translateX(calc(${-at * 100}% + ${e.clientX - from.current}px))`;
  };
  const drop = (e: PointerEvent) => {
    if (from.current === null || !film.current) return;
    const x = e.clientX - from.current;
    from.current = null;
    delete film.current.dataset.drag;
    const next = Math.abs(x) > 40 ? Math.min(7, Math.max(0, at - Math.sign(x))) : at;
    film.current.style.transform = `translateX(${-next * 100}%)`;
    setAt(next);
  };

  // The glass and the phone lean apart as the mouse moves. Written straight to the two elements, so it
  // draws nothing again.
  const lean = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !panes.current || !phone.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    panes.current.style.transform = `translate(${(x * 14).toFixed(1)}px, ${(y * 14).toFixed(1)}px)`;
    phone.current.style.transform = `perspective(1200px) translate(${(x * -6).toFixed(1)}px, ${(y * -8).toFixed(1)}px) rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(y * -8).toFixed(2)}deg)`;
  };
  const rest = () => {
    for (const el of [panes.current, phone.current]) if (el) el.style.transform = "";
  };

  return (
    <section onPointerMove={lean} onPointerLeave={rest} className="ft-hero relative overflow-clip text-white">
      <div className="relative mx-auto grid h-full max-w-6xl px-3 pt-[84px] sm:px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.32fr)] lg:gap-6 lg:pt-[68px] lg:pb-8">
        <div className="relative z-10 text-center lg:self-center lg:text-start">
          {children}
          <a href={`#${item.id}`} className="ft-press glass rise rise-3 mt-5 hidden max-w-[400px] items-center gap-4 rounded-[20px] p-3 pe-4 text-ink [--glass-fill:0.86] [--glass-tint:232_249_242] lg:flex">
            <Caption item={item} go={t.hero.go} />
          </a>
        </div>

        <div className="ft-cluster relative max-lg:mt-4 lg:self-center">
          <div className="ft-sink">
            <div className="phone-rise">
              <div ref={phone} className="ft-lean">
                <PhoneFrame>
                  <div
                    onPointerDown={(e) => {
                      if (e.button || !film.current) return;
                      from.current = e.clientX;
                      film.current.dataset.drag = "";
                      e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerMove={pull}
                    onPointerUp={drop}
                    onPointerCancel={drop}
                    className="ft-screen"
                  >
                    <div ref={film} id="hero-screen" role="tabpanel" aria-label={item.tag} className="ft-film" style={{ transform: place }}>
                      {items.map((it, i) => (
                        <Image
                          key={it.id}
                          src={`/screens/${it.screen}.webp`}
                          alt={i === at ? it.title : ""}
                          fill
                          sizes="(min-width: 1024px) 270px, 230px"
                          draggable={false}
                          className="object-cover object-top"
                          style={{ left: `${i * 100}%`, right: "auto" }}
                          {...(i ? { loading: "eager" as const, fetchPriority: "low" as const } : { preload: true })}
                        />
                      ))}
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          </div>

          <div className="ft-float">
            <div ref={panes} role="tablist" aria-label={t.hero.label} onKeyDown={onKey} className="ft-panes ft-lean">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  role="tab"
                  aria-selected={i === at}
                  aria-controls="hero-screen"
                  tabIndex={i === at ? 0 : -1}
                  onClick={() => setAt(i)}
                  className="ft-pane glass-dark"
                  style={{ "--side": i < 4 ? 1 : -1, "--n": i % 4 } as CSSProperties}
                >
                  <span className="ft-pane-name">
                    <span className="ft-pane-icon">
                      <Icon path={it.icon} className="size-5" />
                    </span>
                    {it.tag}
                  </span>
                  <span aria-hidden className="ft-peek">
                    <Peek id={it.id} t={t} lang={lang} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <a href={`#${item.id}`} className="ft-press glass absolute inset-x-1 bottom-11 z-20 mx-auto flex max-w-md items-center gap-3 rounded-[20px] p-2.5 pe-4 text-ink [--glass-fill:0.92] [--glass-tint:232_249_242] lg:hidden">
            <Caption item={item} go={t.hero.go} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Caption({ item, go }: { item: ShowItem; go: string }) {
  return (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
        <Icon path={item.icon} className="size-6" />
      </span>
      <span key={item.id} className="ft-swap min-w-0 flex-1 text-start">
        <span className="block font-semibold">{item.title}</span>
        <span className="block text-sm text-green-deep">{go}</span>
      </span>
      <Icon path={mdiArrowDown} className="size-5 shrink-0 text-green-deep" />
    </>
  );
}
