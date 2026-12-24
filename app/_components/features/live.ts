"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { CITIES, guessCity, type City } from "./times";

// What the page's working parts share: one clock, the chosen city and which feature is on screen. The
// server knows none of these, so it draws a fixed moment and the browser moves on from there.

// The evening of the app screenshots used on this site: 7 November 2026, 22:43 in India
export const SAMPLE = Date.UTC(2026, 10, 7, 17, 13);

let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const onTick = new Set<() => void>();
const subscribeClock = (listener: () => void) => {
  onTick.add(listener);
  timer ??= setInterval(() => {
    now = Date.now();
    onTick.forEach((l) => l());
  }, 1000);
  return () => {
    onTick.delete(listener);
    if (onTick.size) return;
    clearInterval(timer);
    timer = undefined;
  };
};
const readNow = () => (now ||= Date.now());
export const useNow = () => useSyncExternalStore(subscribeClock, readNow, () => SAMPLE);
export const useMinute = () => useSyncExternalStore(subscribeClock, () => Math.floor(readNow() / 6e4) * 6e4, () => SAMPLE);

// Today as a count of days since 1970, so what shows a date draws again only when the date changes, and
// all sums with dates can be done in UTC, the same on the server and in every time zone
const dayNumber = () => {
  const d = new Date(readNow());
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
};
export const useToday = () => useSyncExternalStore(subscribeClock, dayNumber, () => Date.UTC(2026, 10, 7) / 864e5);

let city: City | undefined;
const onCity = new Set<() => void>();
const subscribeCity = (listener: () => void) => {
  onCity.add(listener);
  return () => {
    onCity.delete(listener);
  };
};
export const useCity = () => useSyncExternalStore(subscribeCity, () => (city ??= guessCity()), () => CITIES[0]);
export const setCity = (id: string) => {
  city = CITIES.find((c) => c.id === id) ?? city;
  onCity.forEach((l) => l());
};

// The ids of the features on screen now; filled in by the deck
export const OnScreen = createContext<readonly string[]>([]);
export const useOnScreen = (id: string) => useContext(OnScreen).includes(id);
