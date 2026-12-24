import type { CSSProperties, ReactNode } from "react";
import {
  mdiBookOpenVariant,
  mdiBookshelf,
  mdiCalendarMonthOutline,
  mdiCalendarStar,
  mdiChatQuestionOutline,
  mdiCheck,
  mdiClockOutline,
  mdiCompassOutline,
  mdiHandsPray,
  mdiMoonWaningCrescent,
  mdiPillar,
  mdiScaleBalance,
  mdiStarCrescent,
  mdiThemeLightDark,
} from "@mdi/js";
import Ahead from "../_components/ahead";
import Ask from "../_components/features/ask";
import Deck from "../_components/features/deck";
import Duas from "../_components/features/duas";
import "../_components/features/features.css";
import Namaz from "../_components/features/namaz";
import Qibla from "../_components/features/qibla";
import Quran from "../_components/features/quran";
import Shelf from "../_components/features/shelf";
import Showcase from "../_components/features/showcase";
import Tasbih from "../_components/features/tasbih";
import ThemePhone from "../_components/features/theme-phone";
import Tools from "../_components/features/tools";
import Icon from "../_components/icon";
import { altClass, DownloadSection, SiteFooter, SiteHeader } from "../_components/site";
import { dicts, type Dict, type Lang } from "../_i18n/dict";

// One entry per entry in the dictionary's `features.main`, in the same order: an anchor id, the app's icon
// and the screenshot from public/screens that the phone at the top shows
const FEATURES = [
  { id: "namaz", icon: mdiClockOutline, screen: "04-prayer-times" },
  { id: "quran", icon: mdiBookOpenVariant, screen: "05-quran-audio" },
  { id: "ask", icon: mdiChatQuestionOutline, screen: "03-ask" },
  { id: "fatawa", icon: mdiScaleBalance, screen: "06-fatawa" },
  { id: "qibla", icon: mdiCompassOutline, screen: "07-qibla" },
  { id: "duas", icon: mdiStarCrescent, screen: "08-duas" },
  { id: "tasbih", icon: mdiHandsPray, screen: "10-tasbih" },
  { id: "tools", icon: mdiCalendarMonthOutline, screen: "11-calendar" },
];

// Icons for `features.more`, in the same order
const MORE_ICONS = [mdiBookshelf, mdiCalendarStar, mdiStarCrescent, mdiPillar, mdiMoonWaningCrescent, mdiThemeLightDark];

// One feature in the deck. Its scroll timeline is called --t-<id>; `row` and `then` name the sheets it
// arrives with and is covered by where two of them share a row (features.css).
function Sheet({ id, next, row = id, then = next, className, children }: { id: string; next?: string; row?: string; then?: string; className: string; children: ReactNode }) {
  const line = (name: string) => `--t-${name}`;
  return (
    <section
      data-ids={id}
      aria-labelledby={`${id}-title`}
      className={`ft-sheet ${next ? "" : "ft-last"}`}
      style={{ "--line": line(id), "--own-phone": line(id), "--own-wide": line(row), "--next-phone": line(next ?? ""), "--next-wide": line(then ?? "") } as CSSProperties}
    >
      <div className={`ft-body ${className}`}>{children}</div>
    </section>
  );
}

// What a feature is, in the dictionary's words. `small` is for the sheets that share a row.
function About({ i, lang, dark = false, small = false }: { i: number; lang: Lang; dark?: boolean; small?: boolean }) {
  const { id, icon } = FEATURES[i];
  const f = dicts[lang].features.main[i];
  return (
    <div>
      <div className={`flex items-center gap-2.5 ${dark ? "text-mint" : "text-green-deep"}`}>
        <span className={`grid size-9 place-items-center rounded-full ${dark ? "glass-dark" : "glass"}`}>
          <Icon path={icon} />
        </span>
        <span className="font-semibold">{f.tag}</span>
        <span className={altClass(lang)}>
          <bdi>{f.alt}</bdi>
        </span>
      </div>
      <h2 id={`${id}-title`} className={`mt-2 font-display text-balance ${small ? "text-3xl" : "text-4xl lg:text-[2.75rem] lg:leading-[1.1] rtl:mt-4 [@media(max-height:760px)]:lg:text-4xl [@media(max-height:760px)]:lg:rtl:text-3xl"}`}>
        {f.title}
      </h2>
      <p className={`mt-2 text-pretty ${dark ? "text-mint" : "text-teal"}`}>{f.text}</p>
      <ul className={`mt-3 grid ${small ? "gap-0.5 text-sm [@media(max-height:760px)]:lg:grid-cols-2" : "gap-1"}`}>
        {f.points.map((p) => (
          <li key={p} className="flex gap-2">
            <Icon path={mdiCheck} className={`mt-0.5 size-4.5 shrink-0 ${dark ? "text-gold" : "text-green"}`} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function More({ t, lang }: { t: Dict["features"]; lang: Lang }) {
  return (
    <Sheet id="more" className="ft-white">
      <div className="grid gap-x-10 px-5 pt-6 lg:grid-cols-[1fr_300px] lg:px-8">
        <div className="lg:self-center lg:pb-8">
          <h2 id="more-title" className="font-display text-4xl lg:text-[2.75rem]">
            {t.moreTitle}
          </h2>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {t.more.map((f, i) => (
              <li key={f.title} className="flex gap-3.5 border-t border-line py-3.5">
                <Icon path={MORE_ICONS[i]} className="mt-0.5 size-6 shrink-0 text-green-deep" />
                <div className="min-w-0">
                  <h3 className="flex flex-wrap items-baseline gap-x-2.5 font-display text-xl">
                    {f.title}
                    <span className={`text-green-deep ${lang === "en" ? "font-arabic text-lg leading-7" : "text-sm font-semibold"}`}>
                      <bdi>{f.alt}</bdi>
                    </span>
                  </h3>
                  <p className="text-sm text-teal">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ThemePhone t={t.live.theme} alt={t.more[5].title} />
      </div>
    </Sheet>
  );
}

export default function FeaturesView({ lang }: { lang: Lang }) {
  const t = dicts[lang].features;
  const live = t.live;
  const items = FEATURES.map((f, i) => ({ ...f, tag: t.main[i].tag, title: t.main[i].title }));
  return (
    <>
      <SiteHeader lang={lang} path="/features" />

      <main>
        <Showcase items={items} t={live} lang={lang}>
          <h1 className="rise font-display text-4xl text-balance lg:text-6xl [@media(max-height:760px)]:lg:text-5xl [@media(max-height:760px)]:lg:rtl:text-4xl">{t.title}</h1>
          <p className="rise rise-1 mx-auto mt-3 max-w-[400px] text-pretty text-mint lg:mx-0">{t.text}</p>
        </Showcase>

        <div className="ft-panel">
          <Deck items={items.map(({ id, icon, tag }) => ({ id, icon, tag }))} label={live.hero.label}>
            <Sheet id="namaz" next="quran" className="ft-loose bg-teal">
              <Namaz t={live.namaz} names={live.times} city={live.city} lang={lang}>
                <About i={0} lang={lang} dark />
              </Namaz>
            </Sheet>

            <Sheet id="quran" next="ask" className="ft-white">
              <div className="ft-split">
                <div className="self-center">
                  <About i={1} lang={lang} />
                </div>
                <Quran t={live.quran} lang={lang} />
              </div>
            </Sheet>

            <Sheet id="ask" next="fatawa" className="ft-emerald ft-loose text-white">
              <Ask t={live.ask} lang={lang}>
                <About i={2} lang={lang} dark />
              </Ask>
            </Sheet>

            <Sheet id="fatawa" next="qibla" className="ft-mint ft-loose">
              <Shelf t={live.shelf}>
                <About i={3} lang={lang} />
              </Shelf>
            </Sheet>

            <div className="ft-pair" data-ids="qibla duas" style={{ "--line": "--t-qibla" } as CSSProperties}>
              <Sheet id="qibla" next="duas" then="tasbih" className="ft-white">
                <div className="ft-half">
                  <About i={4} lang={lang} small />
                  <Qibla t={live.qibla} city={live.city} lang={lang} />
                </div>
              </Sheet>
              <Sheet id="duas" row="qibla" next="tasbih" className="ft-mint">
                <div className="ft-half">
                  <About i={5} lang={lang} small />
                  <Duas t={live.duas} lang={lang} />
                </div>
              </Sheet>
            </div>

            <div className="ft-pair" data-ids="tasbih tools" style={{ "--line": "--t-tasbih" } as CSSProperties}>
              <Sheet id="tasbih" next="tools" then="more" className="ft-white">
                <div className="ft-half">
                  <About i={6} lang={lang} small />
                  <Tasbih t={live.tasbih} lang={lang} />
                </div>
              </Sheet>
              <Sheet id="tools" row="tasbih" next="more" className="ft-teal text-white">
                <div className="ft-half">
                  <About i={7} lang={lang} dark small />
                  <Tools t={live.tools} lang={lang} label={t.main[7].tag} />
                </div>
              </Sheet>
            </div>

            <More t={t} lang={lang} />
          </Deck>

          <div className="-mx-3 pt-3">
            <DownloadSection lang={lang} />
          </div>
        </div>
      </main>
      <Ahead parts=".ft-dial, .ft-body, #download > div" />

      <SiteFooter lang={lang} />
    </>
  );
}
