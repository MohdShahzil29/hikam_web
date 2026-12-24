import { altClass, DownloadSection, PageHero, SiteFooter, SiteHeader } from "../_components/site";
import { dicts, type Lang } from "../_i18n/dict";
import TeamSection from "../_components/team";

export default function AboutView({ lang }: { lang: Lang }) {
  const t = dicts[lang].about;
  return (
    <>
      <SiteHeader lang={lang} path="/about" />

      <main>
        <PageHero lang={lang} alt={t.alt} title={t.title} text={t.text} />

        <section className="reveal mx-auto max-w-3xl px-4 py-8 md:py-10">
          <p className="text-sm font-semibold text-green-deep">{t.storyTag}</p>
          <h2 className="mt-2 font-display text-3xl">{t.storyTitle}</h2>
          <div className="mt-4 space-y-4">
            {t.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              {t.name[0]}
              <span className="font-arabic text-lg text-green-deep">علم</span>
              {t.name[1]}
            </p>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
            <h2 className="reveal font-display text-3xl">{t.valuesTitle}</h2>
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              {t.values.map((v) => (
                <article
                  key={v.title}
                  className="reveal rounded-[20px] border border-line bg-white p-5"
                >
                  <p className={`text-green-deep ${altClass(lang)}`}><bdi>{v.alt}</bdi></p>
                  <h3 className="mt-1 font-display text-xl">{v.title}</h3>
                  <p className="mt-2 text-sm">{v.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TeamSection lang={lang} />

        <section className="border-t border-line">
          <div className="reveal mx-auto max-w-3xl px-4 py-8 md:py-10">
            <h2 className="font-display text-3xl">{t.thanksTitle}</h2>
            <p className="mt-3">{t.thanksText}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {t.thanks.map((x) => (
                <li key={x.name} className="rounded-xl border border-line p-4">
                  <p className="text-sm font-semibold">
                    <bdi>{x.name}</bdi>
                  </p>
                  <p className="text-xs">{x.what}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm">{t.rightsText}</p>
          </div>
        </section>

        <DownloadSection lang={lang} />
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
