"use client";

import { useSyncExternalStore } from "react";
import { weekHours } from "@/data/site";
import s from "./WeekHours.module.css";

const noop = () => () => {};
export function budapestWeekday() {
  const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Budapest" })).getDay();
  return (d + 6) % 7;
}

/** hétfő = 0 … vasárnap = 6 (Budapest szerint); szerveren null */
export function useBudapestWeekday() {
  return useSyncExternalStore(noop, budapestWeekday, () => null);
}

export function WeekHours({ tone = "light" }: { tone?: "light" | "dark" | "decal" }) {
  const today = useBudapestWeekday();

  return (
    <div className={s.wrapper}>
    <ol className={s.week} data-tone={tone} aria-label="Nyitvatartás">
      {weekHours.map((d, i) => (
        <li key={d.day} className={s.day} data-open={d.open || undefined} aria-current={today === i ? "date" : undefined}>
          <span className={s.name}>
            <span className={s.long}>{d.day}</span>
            <span className={s.short} aria-hidden>
              {d.short}
            </span>
          </span>
          <span className={s.value}>{d.value}</span>
        </li>
      ))}
    </ol>
    </div>
  );
}
