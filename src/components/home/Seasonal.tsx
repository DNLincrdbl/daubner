import Image from "next/image";
import Link from "next/link";
import { pages } from "@/lib/catalog";
import { CandyBelt } from "./CandyBelt";
import s from "./Seasonal.module.css";

type Block = { title: string; text: string; href: string; image: string };

export function Seasonal({ blocks, subtitle }: { blocks: Block[]; subtitle: string }) {
  return (
    <div className={s.root}>
      <CandyBelt candies={pages.szaloncukrok.candies} />
      <div className={`wrap ${s.grid}`}>
        <div className={s.text}>
          <h2 className={s.heading}>Ünnepi rendelés</h2>
          <p className={s.subtitle}>{subtitle}</p>
          <Link href="/unnepi-rendeles" className="ribbon ribbon--light">
            Ünnepi rendelés felvétel
          </Link>
        </div>
        <ul className={s.blocks}>
          {blocks.map((b) => (
            <li key={b.href}>
              <Link href={b.href} className={s.block}>
                <Image src={b.image} alt="" width={350} height={350} sizes="14rem" className={s.blockImg} />
                <span className={s.blockTitle}>{b.title}</span>
                <span className={s.blockText}>{b.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
