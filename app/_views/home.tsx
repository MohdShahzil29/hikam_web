import Link from "next/link";
import {
  mdiArrowRight,
  mdiBookOpenVariant,
  mdiBookshelf,
  mdiClockOutline,
  mdiCompassOutline,
  mdiHandsPray,
  mdiMoonWaningCrescent,
  mdiScaleBalance,
  mdiStarCrescent,
} from "@mdi/js";
import Ahead from "../_components/ahead";
import DayStage from "../_components/day-stage";
import Icon from "../_components/icon";
import TeamSection from "../_components/team";
import ScreenCarousel from "../_components/screen-carousel";
import { altClass, DownloadSection, SiteFooter, SiteHeader } from "../_components/site";
import { dicts, localHref, type Lang } from "../_i18n/dict";

// The app's own icon for each entry of `home.features.items`, in the same order
const ICONS = [
  mdiClockOutline,
  mdiBookOpenVariant,
  mdiBookshelf,
  mdiScaleBalance,
  mdiCompassOutline,
  mdiMoonWaningCrescent,
  mdiStarCrescent,
  mdiHandsPray,
];

export default function HomeView({ lang }: { lang: Lang }) {
  const t = dicts[lang].home;
  return (
    <>
      <SiteHeader lang={lang} path="/" />

      <main>
        <DayStage lang={lang} />

        {/* The page slides up over the night like a sheet in the app */}
        <div className="relative z-10 -mt-7 overflow-clip rounded-t-[28px] bg-white">
          <div className="absolute inset-x-0 top-0 h-[1500px] bg-[linear-gradient(#ffffff,var(--color-mint)_45%,#ffffff)]" />
          <section id="features" className="relative scroll-mt-16 pt-10 md:pt-14">
            <div className="mx-auto max-w-6xl px-4">
              <div className="reveal flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-3xl md:text-5xl">{t.features.title}</h2>
                <Link href={localHref(lang, "/features")} className="flex items-center gap-1 text-sm font-semibold text-green-deep hover:underline">
                  {t.features.all}
                  <Icon path={mdiArrowRight} className="size-4 rtl:-scale-x-100" />
                </Link>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-6">
                {t.features.items.map((f, i) =>
                  i < 2 ? (
                    // The two most used, on the app's green card with its large icon in the corner
                    <article key={f.title} className="reveal emerald relative overflow-hidden rounded-[20px] p-6 text-white md:col-span-3">
                      <Icon path={ICONS[i]} className="absolute -end-5 -bottom-7 size-40 text-white/15 rtl:-scale-x-100" />
                      <p className={`text-white ${altClass(lang)}`}><bdi>{f.alt}</bdi></p>
                      <h3 className="mt-1 font-display text-3xl">{f.title}</h3>
                      <p className="relative mt-2 max-w-xs">{f.text}</p>
                    </article>
                  ) : (
                    <article key={f.title} className="reveal glass flex gap-4 rounded-[20px] p-5 md:col-span-2">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
                        <Icon path={ICONS[i]} className="size-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <h3 className="font-display text-xl">{f.title}</h3>
                          <p className={`text-green-deep ${altClass(lang)}`}><bdi>{f.alt}</bdi></p>
                        </div>
                        <p className="mt-1 text-sm text-teal">{f.text}</p>
                      </div>
                    </article>
                  ),
                )}
              </div>
            </div>
          </section>

          <section className="relative overflow-clip pt-10 md:pt-14">
            <h2 className="reveal px-4 text-center font-display text-3xl md:text-5xl">{t.screensTitle}</h2>
            <div className="mt-6 md:mt-8">
              <ScreenCarousel captions={t.hero.screens} prev={t.hero.prev} next={t.hero.next} />
            </div>
          </section>

          <TeamSection lang={lang} more />

          <DownloadSection lang={lang} />
          <SiteFooter lang={lang} />
        </div>
      </main>
      <Ahead parts="main > div" />
    </>
  );
}
