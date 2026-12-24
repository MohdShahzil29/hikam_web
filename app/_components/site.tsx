import Image from "next/image";
import Link from "next/link";
import { dicts, localHref, type Lang } from "../_i18n/dict";
import { mdiCheck, mdiDownload } from "@mdi/js";
import AndroidPhone from "./android-phone";
import Icon from "./icon";
import { FarSkyline, LitWindows, NearSkyline, Stars } from "./skyline";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.mohdshahzil.Hikam";

// The line in the other language under a heading: Urdu in Amiri on English pages, small English on Urdu pages
export const altClass = (lang: Lang) => (lang === "en" ? "font-arabic text-xl leading-8" : "text-sm font-semibold");

export function DownloadButton({
  lang,
  label,
  tone = "green",
  className = "h-11 px-5 text-sm",
}: {
  lang: Lang;
  label?: string;
  tone?: "green" | "white";
  className?: string;
}) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center gap-2 rounded-full font-semibold transition-[transform,background-color] duration-150 active:scale-95 ${
        tone === "white" ? "bg-white text-teal hover:bg-mint" : "bg-green-deep text-white hover:bg-teal"
      } ${className}`}
    >
      <Icon path={mdiDownload} />
      {label ?? dicts[lang].nav.download}
    </a>
  );
}

// The "Get it on Google Play" badge: black, with the four-colour Play mark
function StoreButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      className="inline-flex h-16 items-center gap-3.5 rounded-2xl bg-black ps-5 pe-7 text-white ring-1 ring-white/20 transition-transform duration-150 active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="size-8" aria-hidden>
        <path fill="#2196F3" d="M3.6 1.8 13.5 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4Z" />
        <path fill="#4CAF50" d="M16.8 8.7 13.5 12 3.6 1.8c.4-.3.9-.3 1.3-.1l11.9 7Z" />
        <path fill="#F44336" d="M16.8 15.3 4.9 22.3c-.4.2-.9.2-1.3-.1L13.5 12l3.3 3.3Z" />
        <path fill="#FFC107" d="M20.5 10.5c1.1.6 1.1 2.4 0 3l-3.7 1.8L13.5 12l3.3-3.3 3.7 1.8Z" />
      </svg>
      <span className="text-start leading-tight">
        <span className="block text-xs font-medium">{label}</span>
        <span className="block text-xl font-semibold">Google Play</span>
      </span>
    </a>
  );
}

// A glass bar floating over the page, like the app's tab bar.
// `path` is the current page without the language prefix, so the switch keeps you on the same page
export function SiteHeader({ lang, path }: { lang: Lang; path: string }) {
  const t = dicts[lang].nav;
  const other: Lang = lang === "en" ? "ur" : "en";
  const links = [
    { href: "/features", label: t.features },
    { href: "/about", label: t.about },
  ];
  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3">
      <nav className="glass glass-blur mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full ps-2 pe-2 text-ink">
        <Link href={localHref(lang, "/")} className="flex items-center gap-2.5 rounded-full">
          <Image src="/ilm24x7-logo.jpeg" alt={t.home} width={40} height={40} className="rounded-full" />
          <span className="font-display text-lg max-sm:hidden">Ilm24x7</span>
        </Link>
        <div className="flex items-center gap-1 text-sm font-medium">
          {links.map((l) => (
            <Link
              key={l.href}
              href={localHref(lang, l.href)}
              aria-current={path === l.href ? "page" : undefined}
              className={`hidden rounded-full px-3.5 py-1.5 transition-colors hover:bg-mint sm:block ${path === l.href ? "bg-mint text-green-deep" : ""}`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={localHref(other, path)}
            hrefLang={other}
            lang={other}
            className="me-1 rounded-full px-3.5 py-1.5 transition-colors hover:bg-mint"
          >
            {t.other}
          </a>
          <DownloadButton lang={lang} className="h-10 px-4 text-sm" />
        </div>
      </nav>
    </header>
  );
}

// The top of the inner pages: the hero's dawn sky over the same skyline
export function PageHero({ lang, alt, title, text }: { lang: Lang; alt: string; title: string; text: string }) {
  return (
    <section className="relative overflow-clip bg-[linear-gradient(#0f3b47,#1b6156_50%,#277d62)] text-white">
      <FarSkyline className="text-[#175650]" />
      <NearSkyline className="text-[#0b2c35]" />
      <div className="relative mx-auto max-w-3xl px-4 pt-24 pb-28 text-center md:pt-28 md:pb-36">
        <p className={`rise text-gold ${lang === "en" ? "font-arabic text-2xl" : "font-display text-lg"}`}><bdi>{alt}</bdi></p>
        <h1 className="rise rise-1 mt-1 font-display text-4xl text-balance sm:text-6xl">{title}</h1>
        <p className="rise rise-2 mx-auto mt-3 max-w-lg text-pretty">{text}</p>
      </div>
    </section>
  );
}

// The end of the day: the hero's Isha sky, with the app standing in it
export function DownloadSection({ lang }: { lang: Lang }) {
  const t = dicts[lang].download;
  return (
    <section id="download" className="scroll-mt-20 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative mx-auto grid max-w-6xl overflow-clip rounded-[28px] bg-[linear-gradient(#0b1f26,#0f3b47_70%,#1b5a5a)] text-white md:grid-cols-[1.1fr_1fr]">
        <Stars className="opacity-70" />
        <FarSkyline className="text-[#154a50]" />

        <div className="relative z-20 px-6 pt-10 text-center md:py-14 md:ps-12 md:text-start">
          <h2 className="font-display text-3xl text-balance md:text-5xl">{t.title}</h2>
          <p className="mt-2 text-lg text-cream">{t.text}</p>
          <ul className="mt-5 inline-flex flex-col gap-2 text-start">
            {t.perks.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
                  <Icon path={mdiCheck} className="size-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center md:justify-start">
            <StoreButton href={PLAY_STORE_URL} label={t.play} />
          </div>
        </div>

        {/* The app rising out of the card's bottom edge */}
        <div dir="ltr" className="relative mt-8 mb-1 h-[300px] overflow-y-clip md:mt-0 md:h-auto">
          <div className="absolute top-12 left-1/2 w-[170px] translate-x-[8%] rotate-6 md:top-16 md:w-[205px]">
            <div className="fan" style={{ "--fan": "-45%", "--fan-turn": "-8deg" } as React.CSSProperties}>
              <AndroidPhone src="/screens/03-ask.webp" alt="" sizes="205px" front={false} />
            </div>
          </div>
          <div className="absolute top-4 left-1/2 w-[195px] -translate-x-[82%] -rotate-3 md:top-10 md:w-[240px]">
            <AndroidPhone src="/screens/01-home.webp" alt="Ilm24x7 home screen" sizes="(min-width: 768px) 240px, 195px" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10">
          <NearSkyline className="text-ink" />
          <LitWindows />
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dicts[lang].nav;
  const link = "transition-colors hover:text-green-deep";
  return (
    <footer className="text-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm sm:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/ilm24x7-logo.jpeg" alt="" width={28} height={28} className="rounded-lg" />
          <span className="font-display text-base">Ilm24x7</span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <Link href={localHref(lang, "/features")} className={link}>{t.features}</Link>
          <Link href={localHref(lang, "/about")} className={link}>{t.about}</Link>
          <a href="#download" className={link}>{t.download}</a>
          <Link href={localHref(lang, "/privacy")} className={link}>{t.privacy}</Link>
        </div>
        <p dir="ltr">© {new Date().getFullYear()} Ilm24x7</p>
      </div>
    </footer>
  );
}
