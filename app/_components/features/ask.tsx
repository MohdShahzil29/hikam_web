"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { mdiCheck, mdiMagnify } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { ANSWERS } from "./data";

const BOOKS = ["quran", "hadith", "razawiya", "bahar", "tajush"] as const;
const at = (seconds: number, end?: number) => ({ "--at": `${seconds}s`, "--end": end && `${end}s` }) as CSSProperties;

// Three real questions and what the app's search really answered. Each run is CSS from start to end:
// the question is written, the books are gone through one by one, and the references come in. `run`
// starts it again.
export default function Ask({ t, lang, children }: { t: Dict["features"]["live"]["ask"]; lang: Lang; children: ReactNode }) {
  const order = lang === "ur" ? [2, 1, 0] : [1, 0, 2];
  const [run, setRun] = useState({ q: order[0], n: 0 });
  const answer = ANSWERS[run.q];
  const found = new Set<string>(answer.refs.map((r) => r.book));
  const words = answer.q.split(" ");
  const typed = 0.3 + words.length * 0.09;
  const read = typed + 0.35;
  const done = read + BOOKS.length * 0.16 + 0.25;
  const dir = answer.lang === "ur" ? "rtl" : "ltr";

  return (
    <div className="ft-split">
      <div className="self-center">
        {children}
        <p id="ask-tap" className="mt-5 text-sm font-semibold text-mint">
          {t.tap}
        </p>
        <div className="ft-chips mt-2 flex gap-2 lg:flex-wrap" role="group" aria-labelledby="ask-tap">
        {order.map((q) => (
          <button
            key={q}
            type="button"
            aria-pressed={q === run.q}
            lang={ANSWERS[q].lang === "ur" ? "ur" : undefined}
            dir="auto"
            onClick={() => setRun({ q, n: run.n + 1 })}
            className={`ft-press shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${q === run.q ? "bg-white text-teal" : "bg-white/15 text-white hover:bg-white/25"} ${ANSWERS[q].lang === "ur" ? "font-arabic text-base leading-6" : ""}`}
          >
            {ANSWERS[q].q}
          </button>
        ))}
        </div>
      </div>

      <div key={run.n} className="ft-chat glass [--glass-fill:0.8] [--glass-tint:214_245_234]">
        <p dir={dir} lang={answer.lang === "ur" ? "ur" : undefined} className={`ft-question ${answer.lang === "ur" ? "font-arabic text-xl" : ""}`}>
          <Icon path={mdiMagnify} className="mt-0.5 size-5 shrink-0 text-green-deep" />
          <span>
            {words.map((w, i) => (
              <span key={i} className="ft-act ft-show" style={at(0.3 + i * 0.09, typed + 0.12)}>
                {w}{" "}
              </span>
            ))}
          </span>
        </p>

        <ul className="ft-books">
          {BOOKS.map((b, i) => (
            <li key={b} data-found={found.has(b) ? "" : undefined} style={at(read + i * 0.16)}>
              <span className="ft-act ft-book-look">
                <span className="ft-mini" data-book={b} />
              </span>
              <span className="text-center text-xs leading-4 font-semibold">{t.books[b]}</span>
              {found.has(b) && (
                <span className="ft-act ft-tick" style={at(done - 0.1)}>
                  <Icon path={mdiCheck} className="size-3" />
                </span>
              )}
            </li>
          ))}
        </ul>

        <div aria-live="polite" className="flex flex-col gap-2">
          <p dir={dir} className={`ft-act ft-rise px-1 text-sm font-semibold text-green-deep ${answer.lang === "ur" ? "font-arabic text-base" : ""}`} style={at(done)}>
            {answer.intro}
          </p>
          {answer.refs.map((r, i) => {
            const urdu = answer.lang === "ur";
            return (
              <blockquote key={r.at} className="ft-act ft-rise ft-ref" style={at(done + 0.12 + i * 0.14)}>
                <p dir={dir} lang={urdu ? "ur" : undefined} className={urdu ? "font-arabic text-lg leading-8" : ""}>
                  {r.text}
                </p>
                <footer className="mt-1 text-sm font-semibold text-green-deep">
                  <bdi>{lang === "ur" ? r.atUr : r.at}</bdi>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </div>
  );
}
