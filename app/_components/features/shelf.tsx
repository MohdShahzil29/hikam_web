"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { mdiBookmark } from "@mdi/js";
import type { Dict } from "../../_i18n/dict";
import Icon from "../icon";

// The app's fatawa books and how many volumes of each it has (services/fatawaBooks.ts), with the title
// that goes on the cover, how tall the volumes stand and where the shelf remembers the reader stopped
const BOOKS = [
  { id: "razawiya", cover: "فتاویٰ رضویہ", volumes: 30, tall: 1, stopped: { 9: 408 } as Record<number, number> },
  { id: "bahar", cover: "بہارِ شریعت", volumes: 3, tall: 0.92, stopped: { 1: 362 } as Record<number, number> },
  { id: "tajush", cover: "فتاویٰ تاج الشریعہ", volumes: 4, tall: 0.97, stopped: {} },
  { id: "faiz", cover: "فتاویٰ فیض الرسول", volumes: 3, tall: 0.9, stopped: {} },
  { id: "mustafawiyyah", cover: "فتاویٰ مصطفویہ", volumes: 1, tall: 0.95, stopped: {} },
];
const VOLUMES = BOOKS.flatMap((book, b) => Array.from({ length: book.volumes }, (_, i) => ({ ...book, b, n: i + 1 })));

// Every volume on one shelf. The chosen one stands in front as a bound book, and turns round when
// another is picked.
export default function Shelf({ t, children }: { t: Dict["features"]["live"]["shelf"]; children: ReactNode }) {
  const [at, setAt] = useState(8);
  const shelf = useRef<HTMLDivElement>(null);
  const volume = VOLUMES[at];
  const { title, author } = t.books[volume.b];
  const page = volume.stopped[volume.n];

  const onKey = (e: KeyboardEvent) => {
    const forward = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const by = e.key === forward ? 1 : e.key === "ArrowLeft" || e.key === "ArrowRight" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const next = Math.min(VOLUMES.length - 1, Math.max(0, at + by));
    setAt(next);
    (shelf.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div className="ft-library">
      <div className="ft-split items-center">
        <div>{children}</div>
        <div className="flex items-center justify-center gap-7 max-lg:mt-5 lg:gap-10">
          <div className="ft-stand" dir="ltr">
            <div className="ft-act ft-stand-in">
              <div key={at} className="ft-book" data-book={volume.id}>
                <div className="ft-book-back" />
                <div className="ft-book-pages" />
                <div className="ft-book-top" />
                <div className="ft-book-spine">
                  <span>{volume.n}</span>
                </div>
                <div className="ft-book-front">
                  <span lang="ur" dir="rtl" className="font-arabic text-2xl leading-9 font-bold text-balance">
                    {volume.cover}
                  </span>
                  <span className="ft-star">{volume.n}</span>
                </div>
              </div>
            </div>
          </div>
          <div aria-live="polite" className="glass min-w-0 max-w-60 rounded-[20px] p-4 lg:p-5">
            <p className="font-display text-2xl leading-tight">{title}</p>
            <p className="mt-1 text-sm text-teal">{author}</p>
            <p className="mt-3 inline-block rounded-full bg-mint px-3 py-1 text-sm font-semibold text-green-deep">
              {t.jild} <span className="tabular-nums">{volume.n}</span>
            </p>
            {page && (
              <p className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-green-deep">
                <Icon path={mdiBookmark} className="mt-0.5 size-4 shrink-0" />
                <span>
                  {t.stopped} <span className="tabular-nums">{page}</span>
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 lg:mt-auto">
        <p id="shelf-tap" className="px-5 text-center text-sm text-teal">
          {t.tap}
        </p>
        <div ref={shelf} role="group" aria-labelledby="shelf-tap" onKeyDown={onKey} className="ft-shelf">
          {VOLUMES.map((v, i) => (
            <button
              key={i}
              type="button"
              tabIndex={i === at ? 0 : -1}
              aria-pressed={i === at}
              aria-label={`${t.books[v.b].title}, ${t.jild} ${v.n}`}
              onClick={() => setAt(i)}
              data-book={v.id}
              className="ft-volume"
              style={{ "--tall": v.tall, "--at": `${i * 0.018}s` } as CSSProperties}
            >
              <span className="ft-act ft-drop">
                <span className="ft-spine">
                  {v.n}
                  {v.stopped[v.n] && <span className="ft-ribbon" />}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="ft-plank" />
      </div>
    </div>
  );
}
