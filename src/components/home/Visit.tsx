import Image from "next/image";
import Link from "next/link";
import { company, holidayHours, parking } from "@/data/site";
import { WeekHours } from "../WeekHours";
import { DoorSign } from "./DoorSign";
import s from "./Visit.module.css";

export function Visit() {
  return (
    <div className={`wrap ${s.grid}`}>
      {/* a bolt ajtaja: üvegen aranyozott nyitvatartás, a kilincsen tábla */}
      <div className={s.door}>
        <div className={s.doorGlass}>
          <Image src="/img/daubner-logo.png" alt="" width={205} height={99} className={s.doorLogo} />
          <WeekHours tone="decal" />
        </div>
        <span className={s.handle} aria-hidden />
        <DoorSign fallback="Szerdától vasárnapig, 9-19 óráig várjuk Önöket!" />
      </div>

      <div className={s.info}>
        <h2 className={s.heading}>{company.address}</h2>
        <p className={s.lead}>Szerdától vasárnapig, 9-19 óráig várjuk Önöket!</p>
        <p className={s.more}>
          <Link href="/elerhetosegek#unnepi-nyitvatartas">{holidayHours.title}</Link>
        </p>

        <figure className={s.map}>
          <a href={company.mapsUrl} target="_blank" rel="noreferrer" aria-label="Daubner Cukrászda a térképen (új lapon nyílik)">
            <Image
              src="/img/terkep.jpg"
              alt="Légifotó: Daubner Cukrászda a Szépvölgyi út és a Pusztaszeri út sarkán, mögötte a parkoló"
              width={500}
              height={400}
              sizes="(min-width: 900px) 30vw, 90vw"
            />
          </a>
          <figcaption>{parking.highlight}</figcaption>
        </figure>

        <div className={s.contact}>
          <h3>Információ és rendelés felvétel</h3>
          <p>
            {company.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/-/g, "")}`}>
                {p}
              </a>
            ))}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p className={s.note}>A megrendelt termékeket csak az üzletben tudják átvenni!</p>
          <Link href="/elerhetosegek" className="ribbon ribbon--light">
            Elérhetőségek, nyitvatartás, rendelés átvételi lehetőségek
          </Link>
        </div>
      </div>
    </div>
  );
}
