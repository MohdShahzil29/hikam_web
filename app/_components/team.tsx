import type { CSSProperties } from "react";
import Image from "next/image";
import { mdiArrowRight } from "@mdi/js";
import Link from "next/link";
import { dicts, localHref, type Lang } from "../_i18n/dict";
import Icon from "./icon";
import TiltCard from "./tilt-card";

// Which part of each photo to keep, so that every face stands in the middle of its card
const FOCUS: Record<string, string> = {
  "/akib-v2.jpeg": "35% 0%",
  "/qari-rehan-v2.jpeg": "8% 0%",
};

// The people behind Ilm24x7: a deck of photo cards that is dealt out into a row as it scrolls in, each with
// the name on a pane of glass. Shared by the home and about pages. `more` adds a link to the about page.
export default function TeamSection({ lang, more = false }: { lang: Lang; more?: boolean }) {
  const t = dicts[lang].about;
  return (
    <section id="team" className="scroll-mt-20 px-3 py-10 sm:px-4 md:py-12">
      <div className="relative mx-auto max-w-6xl overflow-clip rounded-[28px] bg-[linear-gradient(#f0faf6,#c5e9dc)] px-3 pt-7 pb-3 sm:px-6 sm:pb-6 md:px-8 md:pt-9 md:pb-8">
        <div className="reveal relative flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <p className="text-sm font-semibold text-green-deep">{t.teamTag}</p>
            <h2 className="mt-1 font-display text-3xl md:text-5xl">{t.teamTitle}</h2>
          </div>
          {more && (
            <Link href={localHref(lang, "/about")} className="flex items-center gap-1 text-sm font-semibold text-green-deep hover:underline">
              {dicts[lang].nav.about}
              <Icon path={mdiArrowRight} className="size-4 rtl:-scale-x-100" />
            </Link>
          )}
        </div>

        <ul className="relative mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {t.team.map((m, i) => (
            <li key={m.image} className="deal" style={{ "--i": i, "--col": i % 2 } as CSSProperties}>
              <TiltCard className="aspect-[3/4] rounded-[24px] bg-mint shadow-[0_16px_32px_-12px_rgb(11_31_38/0.35)]">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  className="object-cover"
                  style={{ objectPosition: FOCUS[m.image] ?? "50% 0%" }}
                  sizes="(min-width: 768px) 340px, 60vw"
                />
                <div className="glass absolute inset-x-2 bottom-2 rounded-2xl px-3 py-2.5 max-md:rtl:py-1 md:inset-x-2.5 md:bottom-2.5 md:px-4 [--glass-fill:0.88] [--glass-tint:232_249_242]">
                  <h3 className="font-display text-base leading-snug max-md:rtl:text-sm md:text-lg">
                    <bdi>{m.name}</bdi>
                  </h3>
                  <p className="text-xs leading-snug text-green-deep md:text-sm">{m.role}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
