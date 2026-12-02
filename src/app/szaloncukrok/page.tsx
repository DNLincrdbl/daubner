import type { Metadata } from "next";
import { CandyPicker } from "@/components/candy/CandyPicker";
import { ProductCard } from "@/components/product/ProductCard";
import { LayerEdge } from "@/components/LayerEdge";
import { getCategory, pages } from "@/lib/catalog";
import s from "../info.module.css";
import c from "./szaloncukrok.module.css";

export const metadata: Metadata = {
  title: "Szaloncukrok",
  description: "Fedezze fel ünnepi kínálatunkat, és olvassa el a rendeléssel kapcsolatos információkat!",
};

export default function CandyPage() {
  const { intro, allergyNote, candies } = pages.szaloncukrok;
  const packs = getCategory("diszdobozos-edessegek")!.items.filter((i) => /^Szaloncukor/.test(i.title));
  const [greeting, request, orderLabel, orderRules, transfer] = intro;

  return (
    <>
      <header className={`wrap ${s.head} ${c.head}`}>
        <h1 className={`${s.title} ${c.title}`}>Szaloncukrok</h1>
        <div>
          <p className={c.unit}>
            Rendelést 0,5 kg-os egységekben tudunk felvenni!
            <br />
            (0,5 kg, 1 kg, 1,5 kg stb.)
          </p>
        </div>
        <div className={c.rules}>
          <p className={c.greeting}>{greeting}</p>
          <p>{request}</p>
          <p>
            <strong>{orderLabel}</strong>
          </p>
          {orderRules.split("\n").map((l) => (
            <p key={l} className={c.rule}>
              {l.replace(/^- /, "")}
            </p>
          ))}
          {transfer.split("\n").map((l, i) => (
            <p key={l} className={i ? c.rule : undefined}>
              {l.replace(/^- /, "")}
            </p>
          ))}
        </div>
      </header>

      <section className={`layer layer--kakao on-dark ${c.picker}`} aria-label="Szaloncukor ízek">
        <LayerEdge color="var(--kakao)" variant={1} />
        <div className="wrap">
          <CandyPicker candies={candies} />
          <p className={c.allergy}>{allergyNote}</p>
        </div>
      </section>

      <section className={`layer ${c.packs}`} aria-label="Szaloncukor válogatások">
        <LayerEdge color="var(--pisztacia-krem)" variant={2} />
        <ul className={`wrap ${c.packGrid}`}>
          {packs.map((p) => (
            <li key={p.title}>
              <ProductCard item={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
