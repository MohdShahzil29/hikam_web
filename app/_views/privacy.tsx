import Link from "next/link";
import { PageHero, SiteFooter, SiteHeader } from "../_components/site";
import { dicts, localHref, type Lang } from "../_i18n/dict";

// The app's privacy policy, linked from the Play Store listing and the app's About screen
export default function PrivacyView({ lang }: { lang: Lang }) {
  const t = dicts[lang].privacy;
  return (
    <>
      <SiteHeader lang={lang} path="/privacy" />

      <main>
        <PageHero lang={lang} alt={t.alt} title={t.title} text={t.updated} />

        <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
          <p>{t.intro}</p>

          <div className="mt-5 space-y-3">
            {t.sections.map((s) => (
              <article key={s.title} className="rounded-[20px] border border-line bg-white p-5">
                <h2 className="font-display text-2xl">{s.title}</h2>
                <ul className="mt-3 list-disc space-y-2 ps-5">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-[20px] border border-green p-5">
            <h2 className="font-display text-2xl">{t.contactTitle}</h2>
            <p className="mt-2">
              {t.contactText}{" "}
              <a href={`mailto:${t.email}`} dir="ltr" className="font-semibold text-green-deep underline">
                {t.email}
              </a>
            </p>
            <p className="mt-2">
              <Link href={localHref(lang, "/delete-data")} className="font-semibold text-green-deep underline">
                {t.deleteLink}
              </Link>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
