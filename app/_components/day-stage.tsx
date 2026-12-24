import type { CSSProperties } from "react";
import Image from "next/image";
import {
  mdiBellRingOutline,
  mdiBookOpenVariant,
  mdiCompassOutline,
  mdiHandsPray,
  mdiWeatherNight,
  mdiWeatherSunsetDown,
  mdiWeatherSunsetUp,
  mdiWhiteBalanceSunny,
} from "@mdi/js";
import { dicts, type Lang } from "../_i18n/dict";
import { PhoneFrame } from "./android-phone";
import DayFallback from "./day-fallback";
import Icon from "./icon";
import { DownloadButton } from "./site";
import { FarSkyline, LitWindows, Moon, NearSkyline, Stars } from "./skyline";

// One day with the app, one prayer to a step: its sky (top to horizon, mixed from the app's teal, green,
// gold and cream), the app screen on the phone and the entry of `features.main` it tells about.
// The times are the ones on the app screens shown.
const STEPS = [
  { id: "fajr", icon: mdiWeatherSunsetUp, time: "05:07", screen: "01-home", feature: null, card: mdiBellRingOutline, sky: ["#0f3b47", "#1b6156 45%", "#3dbf95 78%", "#f3ead3"] },
  { id: "dhuhr", icon: mdiWhiteBalanceSunny, time: "11:56", screen: "05-quran-audio", feature: 1, card: mdiBookOpenVariant, sky: ["#145c4a", "#217559 45%", "#3dbf95 80%", "#ddf3ec"] },
  { id: "asr", icon: mdiWhiteBalanceSunny, time: "14:59", screen: "03-ask", feature: 2, card: mdiBookOpenVariant, sky: ["#114a4b", "#2b6f5c 48%", "#d9b566 82%", "#f3ead3"] },
  { id: "maghrib", icon: mdiWeatherSunsetDown, time: "17:22", screen: "07-qibla", feature: 4, card: mdiCompassOutline, sky: ["#0d2f3a", "#27494c 45%", "#a5742a 78%", "#e2b95b"] },
  { id: "isha", icon: mdiWeatherNight, time: "18:38", screen: "10-tasbih", feature: 6, card: mdiHandsPray, sky: ["#06141a", "#0b1f26 40%", "#0f3b47 78%", "#1b5a5a"] },
];
const LAST = STEPS.length - 1;

// When step `i` arrives and leaves, as shares of the whole scroll (see `.day` in globals.css). The first
// is there from the start and the last stays, so their missing ends lie outside the scroll.
const pass = (i: number) =>
  ({
    "--day-name": "day-in",
    "--day-leave": "day-out",
    "--in": i === 0 ? -2 : i / LAST - 0.1,
    "--to": i === 0 ? -1 : i / LAST - 0.04,
    "--out": i === LAST ? 2 : (i + 1) / LAST - 0.16,
    "--gone": i === LAST ? 3 : (i + 1) / LAST - 0.1,
  }) as CSSProperties;

const arrive = (i: number, name: string) =>
  ({ "--day-name": name, "--in": i / LAST - 0.16, "--to": i / LAST - 0.04 }) as CSSProperties;

const run = (name: string, extra: Record<string, string> = {}) => ({ "--day-name": name, ...extra }) as CSSProperties;

const later = (i: number) => (i > 0 ? { "data-later": "" } : {});

function StripCell({ icon, label, time }: { icon: string; label: string; time: string }) {
  return (
    <>
      <Icon path={icon} className="mx-auto size-5" />
      <span className="mt-1 block text-xs font-semibold">{label}</span>
      <span dir="ltr" className="block text-[11px] leading-4 tabular-nums">{time}</span>
    </>
  );
}

export default function DayStage({ lang }: { lang: Lang }) {
  const t = dicts[lang].home;
  const features = dicts[lang].features.main;

  return (
    <section id="day" className="stage relative bg-ink">
      <DayFallback stageId="day" />
      {/* Where each prayer sits in the scroll, for the strip's links */}
      {STEPS.map((s, i) => (
        <span key={s.id} id={s.id} className="absolute" style={{ top: `calc((100% - 100svh) * ${i / LAST})` }} />
      ))}

      <div className="sticky top-0 h-svh overflow-clip text-white">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            {...later(i)}
            className={`absolute inset-0 ${i ? "day" : ""}`}
            style={{ backgroundColor: "#0b1f26", backgroundImage: `linear-gradient(${s.sky.join(", ")})`, ...(i ? arrive(i, "day-fade-in") : {}) }}
          />
        ))}
        <div className="day absolute inset-0 opacity-60" style={run("day-stars")}>
          <Stars />
        </div>

        <div className="absolute start-[80%] top-0 lg:start-[51%]">
          <div className="day" data-later="" style={run("day-sun")}>
            <div className="size-16 rounded-full bg-[#f7dc9a] shadow-[0_0_0_14px_rgb(247_220_154/0.22),0_0_0_34px_rgb(247_220_154/0.1)] lg:size-20" />
          </div>
        </div>
        <div className="absolute start-[82%] top-[12svh] lg:start-[90%]">
          <div className="day" data-later="" style={run("day-moon")}>
            <Moon className="size-14 lg:size-20" />
          </div>
        </div>

        <div className="day absolute inset-0" style={run("day-pan", { "--pan": "1.2%" })}>
          <div className="day absolute inset-0" style={arrive(LAST, "day-dim")}>
            <FarSkyline className="text-[#175650] [@media(max-height:800px)]:-bottom-[9svh]" />
          </div>
        </div>

        <div className="relative mx-auto flex h-full max-w-6xl flex-col px-4 pt-20 lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 lg:pt-16">
          <div className="lg:relative lg:z-20">
            <div className="grid items-end text-center lg:text-start">
              {STEPS.map((s, i) => {
                const f = s.feature === null ? null : features[s.feature];
                return (
                  <div key={s.id} {...later(i)} className="day-pass col-start-1 row-start-1" style={pass(i)}>
                    {f ? (
                      <>
                        <h2 className="font-display text-3xl leading-tight text-balance sm:text-5xl">{f.title}</h2>
                        <p className="mx-auto mt-3 max-w-xl text-pretty sm:text-lg lg:mx-0">{f.text}</p>
                      </>
                    ) : (
                      <>
                        <h1 className="rise font-display text-4xl leading-[1.1] text-balance sm:text-6xl xl:text-7xl">
                          {t.hero.title}
                          <span className="text-gold">{t.hero.highlight}</span>
                        </h1>
                        <p className="rise rise-1 mx-auto mt-3 max-w-xl text-pretty max-sm:text-[15px] sm:mt-4 sm:text-lg lg:mx-0">{t.hero.text}</p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rise rise-2 mt-4 flex items-center justify-center gap-4 sm:mt-6 lg:justify-start">
              <DownloadButton lang={lang} label={t.hero.cta} tone="white" className="h-12 px-6 text-base" />
              <span className="text-sm max-sm:hidden">{t.hero.free}</span>
            </div>

            {/* The app's prayer strip: shows the hour the page has reached, and jumps to any other */}
            <nav
              aria-label={t.day.label}
              className="rise rise-3 glass glass-blur z-30 rounded-[20px] p-1.5 text-ink max-lg:absolute max-lg:inset-x-3 max-lg:bottom-3 max-lg:mx-auto motion-reduce:max-lg:bottom-10 max-lg:max-w-md lg:mt-8 lg:max-w-lg"
            >
              <div className="relative grid grid-cols-5 text-center">
                {STEPS.map((s, i) => (
                  <a key={s.id} href={`#${s.id}`} className="rounded-2xl py-2 transition-transform duration-150 active:scale-95">
                    <StripCell icon={s.icon} label={t.day.prayers[i]} time={s.time} />
                  </a>
                ))}
                {/* The green pill slides from prayer to prayer. It is a window onto a white copy of the strip
                    that moves the other way, so each letter turns white exactly as the pill reaches it. */}
                <div aria-hidden className="day pointer-events-none absolute inset-y-0 start-0 w-1/5 overflow-hidden rounded-2xl bg-green-deep text-white" style={run("day-pill")}>
                  <div className="day grid h-full w-[500%] grid-cols-5" style={run("day-pill-text")}>
                    {STEPS.map((s, i) => (
                      <div key={s.id} className="py-2">
                        <StripCell icon={s.icon} label={t.day.prayers[i]} time={s.time} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          </div>

          <div className="relative mt-5 flex min-h-0 flex-1 justify-center lg:mt-0 lg:h-full lg:items-center">
            <div className="phone-rise relative h-fit w-[min(58vw,250px)] lg:w-[min(310px,37svh)]">
              <div className="day" style={run("day-tilt")}>
                <PhoneFrame>
                  {STEPS.map((s, i) => (
                    <div key={s.id} {...later(i)} className={`absolute inset-0 ${i ? "day" : ""}`} style={i ? arrive(i, "day-screen") : undefined}>
                      <Image
                        src={`/screens/${s.screen}.webp`}
                        alt={i ? features[s.feature!].title : t.hero.screens[0]}
                        fill
                        sizes="(min-width: 1024px) 310px, 250px"
                        className="object-cover object-top"
                        {...(i ? { loading: "eager" as const, fetchPriority: "low" as const } : { preload: true })}
                      />
                    </div>
                  ))}
                </PhoneFrame>
              </div>

              {/* A pane of glass over the phone's edge with the moment itself */}
              {STEPS.map((s, i) => (
                <div
                  key={s.id}
                  {...later(i)}
                  className={`day-pass glass glass-blur absolute -start-28 hidden w-max items-center gap-3 rounded-[20px] py-3 ps-3 pe-5 text-ink lg:flex ${i % 2 ? "top-[24%]" : "top-[62%]"}`}
                  style={pass(i)}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
                    <Icon path={s.card} />
                  </span>
                  <span>
                    <bdi className={`block font-semibold ${i === 1 || i === LAST ? "font-arabic text-xl leading-9 font-normal" : ""}`}>{t.day.cards[i][0]}</bdi>
                    <span className="block text-sm text-teal">{t.day.cards[i][1]}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="day pointer-events-none absolute inset-0 z-10" style={run("day-pan", { "--pan": "-2%" })}>
          <NearSkyline className="text-[#0b2c35]" />
          <div data-later="" className="day absolute inset-0" style={arrive(LAST, "day-fade-in")}>
            <LitWindows />
          </div>
        </div>
      </div>
    </section>
  );
}
