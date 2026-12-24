import Link from "next/link";
import { PageHero, SiteFooter, SiteHeader } from "../_components/site";
import { dicts, localHref, type Lang } from "../_i18n/dict";

// How to delete your data; Play Console's Data safety form links here as the "Delete data URL"
export default function DeleteDataView({ lang }: { lang: Lang }) {
  const t = dicts[lang].deleteData;
  return (
    <>
      <SiteHeader lang={lang} path="/delete-data" />

      <main>
        <PageHero lang={lang} alt={t.alt} title={t.title} text={t.updated} />

        <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
          <p>{t.intro}</p>

          <article className="mt-5 rounded-[20px] border-2 border-green bg-white p-5">
            <h2 className="font-display text-2xl">{t.stepsTitle}</h2>
            <ol className="mt-3 list-decimal space-y-2 ps-5">
              {t.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <a
              href={`mailto:${t.email}?subject=${encodeURIComponent("Delete my data")}`}
              className="mt-5 inline-block rounded-full bg-green-deep px-5 py-2.5 font-semibold text-white transition-colors hover:bg-teal"
            >
              {t.emailButton}
            </a>
          </article>

          <div className="mt-3 space-y-3">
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

          <p className="mt-5">
            <Link href={localHref(lang, "/privacy")} className="font-semibold text-green-deep underline">
              {dicts[lang].privacy.title}
            </Link>
          </p>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
