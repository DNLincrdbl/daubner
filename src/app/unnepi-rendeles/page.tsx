import type { Metadata } from "next";
import { Inline } from "@/components/RichText";
import { holidayOrderable, holidayOrdering, holidayPoster } from "@/data/site";
import s from "../info.module.css";
import u from "./unnepi.module.css";

export const metadata: Metadata = {
  title: "Ünnepi rendelés felvétel",
  description: holidayOrdering.intro[0],
};

export default function HolidayPage() {
  const { christmas, newYear, facts, slot, thanks } = holidayPoster;
  const t = holidayOrdering.pickupTable;

  return (
    <>
      <header className={`wrap ${s.head}`}>
        <h1 className={s.title}>{holidayOrdering.title}</h1>
        <div className={u.intro}>
          {holidayOrdering.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </header>

      <section className={`wrap ${s.section}`} aria-labelledby="unnepi-info">
        <h2 id="unnepi-info" className="sr-only">
          {holidayPoster.title}
        </h2>
        <div className={u.posters}>
          <article className={u.xmas}>
            <h3 className={u.posterTitle}>{christmas.title}</h3>
            <p className={u.posterSub}>{christmas.subtitle}</p>
            <ol className={u.timeline}>
              {christmas.rows.map((r) => (
                <li key={r.when}>
                  <span className={u.when}>{r.when}</span>
                  <span>{r.text}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className={u.nye}>
            <h3 className={u.posterTitle}>{newYear.title}</h3>
            <p className={u.posterSub}>{newYear.subtitle}</p>
            <ul className={u.dates}>
              {newYear.rows.map((r) => (
                <li key={r.when}>
                  <span className={u.when}>{r.when}</span>
                  <span className="price">{r.time}</span>
                  {r.note && <span className={u.dateNote}>({r.note})</span>}
                </li>
              ))}
            </ul>
            <p className={u.small}>{newYear.note}</p>
          </article>
        </div>

        <div className={u.facts}>
          {facts.map((f) => (
            <p key={f} className={u.fact}>
              {f}
            </p>
          ))}
          <div className={u.slot}>
            <h3 className={s.h3}>{slot.title}</h3>
            <p>{slot.text}</p>
            <p className={u.slots}>
              {slot.slots.map((x, i) => (
                <span key={x}>
                  <span className={`price ${u.slotChip}`}>{x}</span>
                  {i === 0 ? ", " : i === 1 ? " vagy " : " között."}
                </span>
              ))}
            </p>
          </div>
        </div>
        <p className={u.thanks}>{thanks}</p>
      </section>

      <section className={`wrap ${s.section}`} aria-labelledby="atveteli">
        <h2 id="atveteli" className={s.h2}>
          {t.title}
        </h2>
        <div className={s.tableScroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <td />
                {t.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r.date}>
                  <th scope="row">{r.date}</th>
                  {r.cells.map((c, i) => (
                    <td key={i}>
                      {c.split("\n").map((l, j) => (
                        <span key={j} className={j ? u.cellNote : undefined}>
                          {l}
                          {j === 0 && <br />}
                        </span>
                      ))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={u.plus}>
          <h3 className={s.h3}>{holidayOrdering.plusTitle}</h3>
          <ul className={u.plusList}>
            {holidayOrdering.plus.map((p) => (
              <li key={p.text}>
                {p.label && <strong>{p.label} </strong>}
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`layer layer--marcipan ${u.orderable}`} aria-labelledby="rendelheto">
        <div className="wrap">
          <h2 id="rendelheto" className={s.h2}>
            {holidayOrderable.title}
          </h2>
          <p className={u.orderableSub}>{holidayOrderable.subtitle}</p>
          <div className={u.groups}>
            {holidayOrderable.groups.map((g) => (
              <div key={g.title} className={u.group}>
                <h3 className={s.h3}>{g.title}</h3>
                <ul>
                  {g.items.map(([name, size]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span className={u.size}>{size}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={u.bottomNotes}>
            <p>
              <strong>{holidayOrderable.parfe.title}:</strong> {holidayOrderable.parfe.text}
            </p>
            <p className={u.custom}>{holidayOrderable.custom}</p>
          </div>
        </div>
      </section>

      <section className={`wrap ${s.section} ${s.split}`} aria-labelledby="fontos">
        <div>
          <h2 id="fontos" className={s.h2}>
            {holidayOrdering.importantTitle}
          </h2>
        </div>
        <div className={s.prose}>
          {holidayOrdering.important.map((p, i) => (
            <p key={p}>{i === 0 ? <strong>{p}</strong> : p}</p>
          ))}
          {holidayOrdering.outro.map((p) => (
            <p key={p}>
              <Inline text={p} />
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
