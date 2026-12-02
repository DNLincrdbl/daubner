"use client";

import { useState } from "react";
import type { Candy as CandyT } from "@/lib/catalog";
import { Candy, wrapperColors } from "./Candy";
import s from "./CandyPicker.module.css";

export function CandyPicker({ candies }: { candies: CandyT[] }) {
  const [sel, setSel] = useState(0);
  const c = candies[sel];
  const colors = wrapperColors(c.wrapper);

  return (
    <div className={s.root}>
      <div className={s.tray} role="group" aria-label="Szaloncukrok">
        {candies.map((k, i) => {
          const col = wrapperColors(k.wrapper);
          return (
            <button
              key={k.name}
              type="button"
              className={s.pick}
              aria-pressed={sel === i}
              onClick={() => setSel(i)}
            >
              <span className={s.candyStack}>
                {col.map((cc, j) => (
                  <Candy key={cc} color={cc} className={`${s.candy} ${j ? s.candyBack : ""}`} />
                ))}
              </span>
              <span className={s.pickName}>{k.name.replace(/ szaloncukor.*/, "")}</span>
            </button>
          );
        })}
      </div>

      <article className={s.detail} aria-live="polite" key={c.name}>
        <div className={s.detailHead}>
          <span className={s.bigStack}>
            {colors.map((cc, j) => (
              <Candy key={cc} color={cc} className={`${s.big} ${j ? s.bigBack : ""}`} />
            ))}
          </span>
          <div>
            <h3 className={s.name}>{c.name}</h3>
            <p className={s.wrapper}>({c.wrapper})</p>
            <p className={s.price}>
              <span className="price">{c.price}</span>
              {c.note && <span className={s.note}>{c.note}</span>}
            </p>
          </div>
        </div>
        <dl className={s.facts}>
          <div>
            <dt>Összetevők</dt>
            <dd>{c.ingredients}</dd>
          </div>
          <div>
            <dt>Allergének</dt>
            <dd>{c.allergens}</dd>
          </div>
          <div>
            <dt>Nyomokban tartalmazhat</dt>
            <dd>{c.traces}</dd>
          </div>
          <div>
            <dt>Tápérték tartalom/100g</dt>
            <dd>{c.nutrition}</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
