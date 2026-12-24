// Hijri dates by the Umm al-Qura calendar built into the browser, as in the app. Days are counted from
// 1970 in UTC.
const calendar = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { timeZone: "UTC", year: "numeric", month: "numeric", day: "numeric" });
export const hijri = (day: number) => {
  const p = Object.fromEntries(calendar.formatToParts(day * 864e5).map((x) => [x.type, parseInt(x.value, 10)]));
  return { year: p.year, month: p.month, day: p.day };
};

// The moon on a night of the Hijri month: full on the 14th, its lit side on the right until then. The
// night side is laid over a full moon, so the craters only show where there is light.
const nightSide = (day: number) => {
  const age = ((day - 0.4) / 29.5 + 0.5) % 1;
  const lean = Math.cos(age * 2 * Math.PI); // 1 when there is no night side, −1 when it is all night
  const rx = Math.abs(lean * 9).toFixed(2);
  return age < 0.5 ? `M0-9A9 9 0 0 1 0 9A${rx} 9 0 0 ${lean > 0 ? 0 : 1} 0-9Z` : `M0-9A9 9 0 0 0 0 9A${rx} 9 0 0 ${lean > 0 ? 1 : 0} 0-9Z`;
};
export function MoonPhase({ day, className }: { day: number; className?: string }) {
  return (
    <svg viewBox="-10 -10 20 20" className={className} aria-hidden>
      <circle r="8.8" fill="#f3ead3" />
      <path d="M-3-5a2 2 0 1 0 .1 0ZM3.4-1.6a2.6 2.6 0 1 0 .1 0ZM-3.4 2a1.5 1.5 0 1 0 .1 0Z" fill="#c9a24e" fillOpacity=".3" />
      <path d={nightSide(day)} fill="#1b4a56" />
    </svg>
  );
}
