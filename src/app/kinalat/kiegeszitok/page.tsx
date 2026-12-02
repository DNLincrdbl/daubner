import type { Metadata } from "next";
import { CategoryNav } from "@/components/product/CategoryNav";
import { extras } from "@/data/site";
import s from "../kinalat.module.css";

export const metadata: Metadata = { title: "Kiegészítők" };

export default function ExtrasPage() {
  return (
    <>
      <header className={`wrap ${s.head}`}>
        <CategoryNav active="kiegeszitok" />
        <div className={s.headGrid}>
          <h1 className={s.title}>Kiegészítők</h1>
        </div>
      </header>
      <div className={`on-dark ${s.case}`}>
      <div className={`wrap ${s.menu}`}>
        {extras.map((g) => (
          <section key={g.title} className={s.menuGroup} aria-labelledby={`g-${g.title}`}>
            <h2 id={`g-${g.title}`}>{g.title}</h2>
            {g.lead && <p className={s.menuLead}>{g.lead}</p>}
            <ul className={s.menuList}>
              {g.items.map(([name, price]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className={s.dots} aria-hidden />
                  <span className="price">{price}</span>
                </li>
              ))}
            </ul>
            {g.note && <p className={s.menuNote}>{g.note}</p>}
          </section>
        ))}
      </div>
      </div>
    </>
  );
}
