import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from "adhan";

// Prayer times and the Qibla for a city, worked out in the browser the way the app does it
// (Hikam/client: services/prayerParams.ts and (qibla)/Qibla.tsx).

export type City = { id: string; en: string; ur: string; lat: number; lon: number; tz: string };

export const CITIES: City[] = [
  { id: "delhi", en: "Delhi", ur: "دہلی", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata" },
  { id: "mumbai", en: "Mumbai", ur: "ممبئی", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata" },
  { id: "kolkata", en: "Kolkata", ur: "کولکاتا", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata" },
  { id: "hyderabad", en: "Hyderabad", ur: "حیدرآباد", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata" },
  { id: "bengaluru", en: "Bengaluru", ur: "بنگلور", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata" },
  { id: "lucknow", en: "Lucknow", ur: "لکھنؤ", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata" },
  { id: "bareilly", en: "Bareilly", ur: "بریلی", lat: 28.367, lon: 79.4304, tz: "Asia/Kolkata" },
  { id: "srinagar", en: "Srinagar", ur: "سری نگر", lat: 34.0837, lon: 74.7973, tz: "Asia/Kolkata" },
  { id: "karachi", en: "Karachi", ur: "کراچی", lat: 24.8607, lon: 67.0011, tz: "Asia/Karachi" },
  { id: "lahore", en: "Lahore", ur: "لاہور", lat: 31.5204, lon: 74.3587, tz: "Asia/Karachi" },
  { id: "islamabad", en: "Islamabad", ur: "اسلام آباد", lat: 33.6844, lon: 73.0479, tz: "Asia/Karachi" },
  { id: "dhaka", en: "Dhaka", ur: "ڈھاکہ", lat: 23.8103, lon: 90.4125, tz: "Asia/Dhaka" },
  { id: "makkah", en: "Makkah", ur: "مکہ مکرمہ", lat: 21.3891, lon: 39.8579, tz: "Asia/Riyadh" },
  { id: "madinah", en: "Madinah", ur: "مدینہ منورہ", lat: 24.5247, lon: 39.5692, tz: "Asia/Riyadh" },
  { id: "dubai", en: "Dubai", ur: "دبئی", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
  { id: "london", en: "London", ur: "لندن", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { id: "newyork", en: "New York", ur: "نیویارک", lat: 40.7128, lon: -74.006, tz: "America/New_York" },
  { id: "toronto", en: "Toronto", ur: "ٹورنٹو", lat: 43.6532, lon: -79.3832, tz: "America/Toronto" },
];

// The visitor's own time zone picks the city to start with. Browsers still call India's by its old name.
export const guessCity = () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone.replace("Calcutta", "Kolkata").replace("Dacca", "Dhaka");
  return CITIES.find((c) => c.tz === tz) ?? CITIES[0];
};

export const PRAYERS = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"] as const;
export type Moment = { at: number; min: number; label: string }; // epoch ms, minutes into the city's day, "05:07"

const clocks = new Map<string, Intl.DateTimeFormat>();
const inCity = (ms: number, tz: string) => {
  let clock = clocks.get(tz);
  if (!clock) {
    clock = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    clocks.set(tz, clock);
  }
  const p = Object.fromEntries(clock.formatToParts(ms).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, min: +p.hour * 60 + +p.minute + +p.second / 60, label: `${p.hour}:${p.minute}` };
};

// Karachi method with the Hanafi Asr: the app's own settings
const params = CalculationMethod.Karachi();
params.madhab = Madhab.Hanafi;

const days = new Map<string, Moment[]>();
const momentsOn = (city: City, y: number, m: number, d: number) => {
  const key = `${city.id} ${y}-${m}-${d}`;
  let day = days.get(key);
  if (!day) {
    const times = new PrayerTimes(new Coordinates(city.lat, city.lon), new Date(y, m - 1, d), params);
    day = PRAYERS.map((p) => {
      const at = times[p].getTime();
      const { min, label } = inCity(at, city.tz);
      return { at, min, label };
    });
    days.set(key, day);
  }
  return day;
};

// The city's six moments today, the time there now, and tomorrow's Fajr
export const cityDay = (city: City, now: number) => {
  const { y, m, d, min } = inCity(now, city.tz);
  const next = new Date(y, m - 1, d + 1);
  return { moments: momentsOn(city, y, m, d), min, fajr: momentsOn(city, next.getFullYear(), next.getMonth() + 1, next.getDate())[0] };
};

// The prayer after a time of day, and when it is: tomorrow's Fajr once Isha has begun. Sunrise ends Fajr
// but is no prayer.
export const nextPrayer = (moments: Moment[], fajr: Moment, min: number) => {
  const i = moments.findIndex((m, k) => k !== 1 && m.min > min);
  return i < 0 ? { i: 0, moment: fajr } : { i, moment: moments[i] };
};

// The way to the Kaaba, in degrees clockwise from North
export const qiblaFrom = ({ lat, lon }: City) => {
  const rad = Math.PI / 180;
  const by = (39.8262 - lon) * rad;
  const y = Math.sin(by);
  const x = Math.cos(lat * rad) * Math.tan(21.4225 * rad) - Math.sin(lat * rad) * Math.cos(by);
  return (Math.atan2(y, x) / rad + 360) % 360;
};
