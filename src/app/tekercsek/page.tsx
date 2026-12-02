import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RollSpiral } from "@/components/RollSpiral";
import { Inline } from "@/components/RichText";
import { getProduct, pages, resolveLegacy } from "@/lib/catalog";
import s from "../info.module.css";
import t from "./tekercsek.module.css";

export const metadata: Metadata = {
  title: "Tekercsek",
  description: "Tekintse meg tekercskínálatunkat és rendelési információinkat!",
};

export default function RollsPage() {
  const { subtitle, intro, rolls, outro } = pages.tekercsek;
  const [greeting, ...rules] = intro;
  const wrapIdx = outro.indexOf("Díszcsomagolás:");

  return (
    <>
      <header className={`wrap ${s.head}`}>
        <h1 className={s.title}>Tekercsek</h1>
        <span className={s.kicker}>{subtitle}</span>
      </header>

      <section className="wrap" aria-label="Tekercsek">
        <ul className={t.rolls}>
          {rolls.map((r) => {
            const slug = resolveLegacy(r.slug);
            const p = slug ? getProduct(slug) : undefined;
            return (
              <li key={r.name} className={t.roll}>
                <div className={t.visual}>
                  <RollSpiral name={r.name} className={t.spiral} />
                  {p?.image && <Image src={p.image} alt={r.name} width={350} height={350} className={t.photo} sizes="(min-width: 900px) 20vw, 50vw" />}
                </div>
                <div className={t.body}>
                  <h2 className={t.name}>{r.name}</h2>
                  <p className={t.price}>
                    <span className="price">{r.price}</span>
                    <span>{r.weight}</span>
                  </p>
                  <p>{r.desc}</p>
                  {r.mark && (
                    <p className={t.mark}>
                      Jelölése: <strong>{r.mark}</strong>
                    </p>
                  )}
                  <p className={t.keeps}>{r.keeps}</p>
                  {slug && (
                    <Link href={`/termek/${slug}`} className={t.more}>
                      Összetevők
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`wrap ${s.section} ${s.split}`} aria-label="Rendelési információk">
        <div className={s.cardDark}>
          <p className={t.greeting}>{greeting}</p>
          {rules.map((l, i) => (
            <p key={i} className={l.startsWith("- ") ? t.rule : undefined}>
              <Inline text={l.replace(/^- /, "")} />
            </p>
          ))}
        </div>
        <div className={s.prose}>
          {outro.slice(0, wrapIdx).map((l) => (
            <p key={l}>{l}</p>
          ))}
          <div className={t.wrapBox}>
            <Image src="/img/tekercs-diszcsomagolas.png" alt="Díszcsomagolás" width={288} height={227} className={t.wrapImg} />
            <div>
              <h2 className={s.h3}>{outro[wrapIdx]}</h2>
              <p>{outro[wrapIdx + 1]}</p>
            </div>
          </div>
          {outro.slice(wrapIdx + 2).map((l) => (
            <p key={l} className={t.small}>
              {l}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
