import type { Metadata } from "next";
import { Inline } from "@/components/RichText";
import { pages } from "@/lib/catalog";
import s from "../info.module.css";

export const metadata: Metadata = { title: "Panaszkezelési szabályzat" };

const SUBHEADS = new Set([
  "Szóbeli panasz",
  "Írásbeli panasz",
  "A szóbeli panasz kivizsgálása",
  "Az írásbeli panasz kivizsgálása",
  "Fővárosi/megyei kormányhivatalok fogyasztóvédelmi szervezeti egységei",
  "Békéltető Testület",
  "Gazdasági és Versenyhivatal",
]);

export default function ComplaintsPage() {
  // a forrásban egy felsorolás sora kettétört, és a lábjegyzet kétszer szerepel
  const lines = pages.panasz.reduce<string[]>((acc, l) => {
    if (l === "indokát,") acc[acc.length - 1] += " " + l;
    else if (!acc.includes(l) || !l.startsWith("¹")) acc.push(l);
    return acc;
  }, []);
  const [title, company, ...rest] = lines;

  return (
    <article className={`wrap ${s.section}`}>
      <header className={s.head} style={{ paddingTop: 0 }}>
        <h1 className={s.titleSmall}>{title.charAt(0) + title.slice(1).toLowerCase()}</h1>
        <p className={s.lead}>{company}</p>
      </header>
      <div className={s.prose}>
        {rest.map((l, i) =>
          l.endsWith("?") ? (
            <h2 key={i} className={s.h3}>
              {l}
            </h2>
          ) : SUBHEADS.has(l) ? (
            <h3 key={i} style={{ marginTop: "1.25rem", fontSize: "var(--step-1)" }}>
              {l}
            </h3>
          ) : l === "***" ? (
            <hr key={i} />
          ) : (
            <p key={i}>
              <Inline text={l} />
            </p>
          ),
        )}
      </div>
    </article>
  );
}
