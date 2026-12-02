"use client";

import { weekHours } from "@/data/site";
import { useBudapestWeekday } from "../WeekHours";
import s from "./Visit.module.css";

/** Az ajtón lógó tábla: a mai nap nyitvatartása (Budapest szerint). */
export function DoorSign({ fallback }: { fallback: string }) {
  const today = useBudapestWeekday();
  const d = today === null ? null : weekHours[today];
  return (
    <div className={s.sign} data-closed={(d && !d.open) || undefined} role="note" aria-label={d ? `${d.day}: ${d.value}` : fallback}>
      <span className={s.cord} aria-hidden />
      <span className={s.card} aria-hidden>
        {d ? (
          <>
            <span className={s.signDay}>{d.day}</span>
            <span className={s.signValue}>{d.value}</span>
          </>
        ) : (
          <span className={s.signValue}>{fallback}</span>
        )}
      </span>
    </div>
  );
}
