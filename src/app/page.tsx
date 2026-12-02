import Link from "next/link";
import { ShopWindow, type ShelfItem } from "@/components/home/ShopWindow";
import { Story } from "@/components/home/Story";
import { CakeBoxes, type BoxData } from "@/components/home/CakeBoxes";
import { Seasonal } from "@/components/home/Seasonal";
import { Visit } from "@/components/home/Visit";
import { GlazeDrip } from "@/components/LayerEdge";
import { categories, getCategory } from "@/lib/catalog";
import { about, company, homeBlocks, holidayPoster } from "@/data/site";
import s from "./page.module.css";

const PAPERS: BoxData["paper"][] = ["rozsa", "zsolnay", "majolika", "habcsok", "meggy", "zsolnay", "rozsa"];

export default function Home() {
  // a kirakat felső polca: tortaszeletek; az alsó: szeletek
  const tortak = getCategory("tortak")!;
  const szeletek = getCategory("szeletek")!;
  const top: ShelfItem[] = tortak.items
    .filter((i) => i.sliceImage)
    .slice(0, 6)
    .map((i) => ({ title: i.title, image: i.sliceImage!, price: i.price, href: `/termek/${i.slug}` }));
  const bottom: ShelfItem[] = ["Házi francia szelet", "Somlói galuska", "Málnás omlett", "Gesztenye püré", "Házi sima szelet", "Áfonyás rigókocka"]
    .map((t) => szeletek.items.find((i) => i.title === t))
    .filter((i) => i?.image)
    .map((i) => ({
      title: i!.title,
      image: i!.image!,
      price: i!.price,
      href: i!.slug ? `/termek/${i!.slug}` : "/kinalat/szeletek",
    }));

  const boxes: BoxData[] = categories.map((c, i) => ({
    key: c.key,
    title: c.title,
    href: `/kinalat/${c.key}`,
    paper: PAPERS[i % PAPERS.length],
    images: c.items
      .filter((x) => x.image && !/hungarocell/i.test(x.title))
      .slice(0, 3)
      .map((x) => x.image!),
  }));

  return (
    <>
      <ShopWindow shelves={[top, bottom]} founded={company.founded} />

      <section className={s.story} aria-label="Rólunk">
        <Story text={about} master={company.master}>
          <div className={s.actions}>
            <Link href="/kinalat/tortak" className="ribbon">
              8-16 szeletes torták
            </Link>
            <Link href="/unnepi-rendeles" className={s.secondary}>
              Ünnepi rendelés felvétel
            </Link>
          </div>
        </Story>
      </section>

      <section className={`layer ${s.offer}`} aria-labelledby="kinalat">
        <div className={`tiles ${s.tilesBand}`} aria-hidden />
        <div className="wrap">
          <div className={s.offerHead}>
            <h2 id="kinalat" className={s.offerTitle}>
              Kínálatunk
            </h2>
            <p className={s.offerNote}>Napi kínálatunkról kérjük, tájékozódjanak személyesen üzletünkben!</p>
          </div>
          <CakeBoxes boxes={boxes} />
          <p className={s.extras}>
            <Link href="/kinalat/kiegeszitok">Kiegészítők</Link>
          </p>
        </div>
      </section>

      <section className={`layer layer--malna on-dark ${s.season}`} aria-label="Ünnepi rendelés">
        <Seasonal blocks={homeBlocks} subtitle={holidayPoster.christmas.subtitle} />
        <GlazeDrip color="var(--meggy)" size={40} />
      </section>

      <section className={`layer layer--kakao on-dark ${s.visit}`} aria-label="Elérhetőségek">
        <Visit />
      </section>
    </>
  );
}
