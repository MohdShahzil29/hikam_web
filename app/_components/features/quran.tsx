"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { mdiAccountVoice, mdiPause, mdiPlay, mdiSkipNext, mdiSkipPrevious } from "@mdi/js";
import type { Dict, Lang } from "../../_i18n/dict";
import Icon from "../icon";
import { Picker, Segments } from "./controls";
import { FATIHA } from "./data";
import { useOnScreen } from "./live";

// Four of the app's reciters, by their names on EveryAyah and on the app's own source, AlQuran Cloud. That one
// often stops in the middle of a file, so it comes second. Nothing is fetched until the visitor presses play.
const QARIS = [
  ["Alafasy_64kbps", "ar.alafasy"],
  ["Abdul_Basit_Murattal_64kbps", "ar.abdulbasitmurattal"],
  ["Husary_64kbps", "ar.husary"],
  ["Abdurrahmaan_As-Sudais_64kbps", "ar.abdurrahmaansudais"],
];
const recitation = (server: number, qari: number, ayah: number) => {
  const name = QARIS[qari][server];
  return server
    ? `https://cdn.islamic.network/quran/audio/64/${name}/${ayah + 1}.mp3`
    : `https://everyayah.com/data/${name}/00100${ayah + 1}.mp3`;
};

export const TARJUMA = [
  { value: "ur", label: "اردو", lang: "ur" },
  { value: "en", label: "English", lang: "en" },
  { value: "hi", label: "हिंदी", lang: "hi" },
  { value: "roman", label: "Hinglish", lang: "ur-Latn" },
] as const;
export type Tarjuma = (typeof TARJUMA)[number]["value"];

// Al-Fatiha, one ayah in the middle at a time, with its tarjuma and a recitation that moves it along
export default function Quran({ t, lang }: { t: Dict["features"]["live"]["quran"]; lang: Lang }) {
  const [at, setAt] = useState(1);
  const [tarjuma, setTarjuma] = useState<Tarjuma>(lang);
  const [qari, setQari] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false); // for the server
  const [failed, setFailed] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const soon = useRef<HTMLAudioElement | null>(null);
  const server = useRef(0); // the one that answers
  const late = useRef<ReturnType<typeof setTimeout>>(undefined);
  const onScreen = useOnScreen("quran");

  // Bring the chosen ayah to the middle, also when the text reflows
  useLayoutEffect(() => {
    const box = view.current;
    const rows = list.current;
    if (!box || !rows) return;
    const centre = () => {
      const row = rows.children[at] as HTMLElement;
      rows.style.transform = `translateY(${Math.round(box.clientHeight / 2 - row.offsetTop - row.offsetHeight / 2)}px)`;
    };
    centre();
    const sizes = new ResizeObserver(centre);
    sizes.observe(rows);
    sizes.observe(box);
    return () => sizes.disconnect();
  }, [at]);

  const play = (ayah: number, by = qari, turn = 0) => {
    const player = (audio.current ??= new Audio());
    clearTimeout(late.current);
    setAt(ayah);
    setFailed(false);
    setPlaying(true);
    // Also when the phone or the next feature stops it. At the end of an ayah onended decides.
    player.onpause = () => player.ended || setPlaying(false);
    player.onended = () => (ayah + 1 < FATIHA.length ? play(ayah + 1, by) : setPlaying(false));
    player.onplaying = () => {
      clearTimeout(late.current);
      setWaiting(false);
      // The next one loads while this one sounds
      if (ayah + 1 < FATIHA.length) soon.current = new Audio(recitation(server.current, by, ayah + 1));
    };
    // Refused, or four seconds without a sound: ask the other server. The third time there is only waiting.
    const other = () => {
      if (turn > 1 || player.paused) return false;
      server.current = 1 - server.current;
      play(ayah, by, turn + 1);
      return true;
    };
    player.onwaiting = () => {
      clearTimeout(late.current);
      setWaiting(true);
      late.current = setTimeout(other, 4000);
    };
    player.onerror = () => {
      if (other()) return;
      setPlaying(false);
      setFailed(true);
    };
    player.src = recitation(server.current, by, ayah);
    // A newer play() interrupts this one; real failures arrive in onerror
    player.play().catch(() => {});
  };
  const go = (ayah: number) => {
    const next = (ayah + FATIHA.length) % FATIHA.length;
    if (playing) play(next);
    else setAt(next);
  };

  // The next feature has covered this one, or the visitor has left the page: end the recitation
  useEffect(() => {
    if (!onScreen) audio.current?.pause();
  }, [onScreen]);
  useEffect(() => () => audio.current?.pause(), []);

  return (
    <div className="ft-reader glass [--glass-fill:0.55]" dir={lang === "ur" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between gap-3 p-3 pb-0">
        <Segments label={t.tarjuma} options={[...TARJUMA]} value={tarjuma} onChange={setTarjuma} className="flex-1" />
      </div>

      <div ref={view} className="ft-page relative min-h-0 flex-1 overflow-clip">
        <ol ref={list} className="ft-lyrics">
          {FATIHA.map((ayah, i) => (
            <li key={i} data-on={i === at ? "" : undefined}>
              <button type="button" onClick={() => go(i)} className="w-full px-5 py-3 text-center">
                <span lang="ar" dir="rtl" className="block font-arabic text-[1.75rem] leading-[1.9] md:text-[2.1rem]">
                  {ayah.ar}
                </span>
                <span lang={TARJUMA.find((x) => x.value === tarjuma)?.lang} dir={tarjuma === "ur" ? "rtl" : "ltr"} className="block text-balance text-teal md:text-lg">
                  {ayah[tarjuma]}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 p-3">
        <button type="button" onClick={() => go(at - 1)} aria-label={t.prev} className="ft-press grid size-11 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
          <Icon path={mdiSkipPrevious} className="size-6 rtl:-scale-x-100" />
        </button>
        <button
          type="button"
          onClick={() => (playing ? audio.current?.pause() : play(at))}
          aria-busy={playing && waiting}
          className="ft-press flex h-12 items-center gap-2 rounded-full bg-green-deep ps-4 pe-5 font-semibold text-white"
        >
          <span className="relative">
            <Icon path={playing ? mdiPause : mdiPlay} className="size-6" />
            {playing && waiting && <span className="ft-wait" />}
          </span>
          {playing ? t.pause : t.play}
        </button>
        <button type="button" onClick={() => go(at + 1)} aria-label={t.next} className="ft-press grid size-11 shrink-0 place-items-center rounded-full bg-mint text-green-deep">
          <Icon path={mdiSkipNext} className="size-6 rtl:-scale-x-100" />
        </button>
        <Picker
          id="qari"
          label={t.qari}
          icon={mdiAccountVoice}
          options={t.qaris.map((name, value) => ({ value, label: name }))}
          value={qari}
          onChange={(next) => {
            setQari(next);
            if (playing) play(at, next);
          }}
          className="h-11 min-w-40 bg-mint text-green-deep sm:ms-auto"
        />
      </div>
      <p role="status" className="px-4 pb-3 text-center text-sm text-teal empty:hidden">
        {failed ? t.error : ""}
      </p>
    </div>
  );
}
