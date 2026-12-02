import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WeekHours } from "@/components/WeekHours";
import { company, emailNotes, holidayHours, hygiene, parking, pickupNotes, whistleblowing, energyReport } from "@/data/site";
import { EnergyReport } from "@/components/info/EnergyReport";
import s from "../info.module.css";
import e from "./elerhetosegek.module.css";

export const metadata: Metadata = {
  title: "Elérhetőségek, nyitvatartás",
  description: `${company.fullName}, ${company.address}. Nyitvatartás: hétfő, kedd zárva, szerdától vasárnapig 9-19 óráig.`,
};

export default function ContactPage() {
  return (
    <>
      <header className={`wrap ${s.head}`}>
        <h1 className={s.titleSmall}>Elérhetőségek, nyitvatartás, rendelés átvételi lehetőségek, egyéb információk</h1>
      </header>

      <section className={`wrap ${e.top}`} aria-label="Cég adatai és nyitvatartás">
        <address className={e.company}>
          <strong className={e.companyName}>{company.name}</strong>
          <a href={company.mapsUrl} target="_blank" rel="noreferrer" className={e.address}>
            {company.address}
          </a>
          <span>Adószám: {company.taxNumber}</span>
          <span>Cégjegyzékszám: {company.registry}</span>
        </address>
        <div>
          <h2 className={s.h3}>Nyitvatartás</h2>
          <WeekHours />
        </div>
      </section>

      <section className={`wrap ${s.section}`} id="unnepi-nyitvatartas" aria-labelledby="unnepi-ny">
        <h2 id="unnepi-ny" className={s.h2}>
          {holidayHours.title}
        </h2>
        <div className={e.holidayGrid}>
          <div className={s.tableScroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <td />
                  {holidayHours.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {holidayHours.rows.map((r) => (
                  <tr key={r.date} className={r.pickup ? undefined : s.closed}>
                    <th scope="row">
                      {r.date} <span className={e.dayName}>{r.day}</span>
                    </th>
                    {r.pickup ? (
                      <>
                        <td>{r.open}</td>
                        <td>{r.pickup}</td>
                      </>
                    ) : (
                      <td colSpan={2}>{r.open}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={s.note}>
            {pickupNotes.map((n, i) => (
              <p key={n}>{i === 2 ? <strong>{n}</strong> : n}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={`layer layer--kakao on-dark ${e.order}`} aria-labelledby="rendeles">
        <div className={`wrap ${s.split}`}>
          <div>
            <h2 id="rendeles" className={s.h2}>
              Információ és rendelés felvétel
            </h2>
            <dl className={e.channels}>
              <div>
                <dt>Telefonon:</dt>
                {company.phones.map((p) => (
                  <dd key={p}>
                    Mobil: <a href={`tel:${p.replace(/-/g, "")}`}>{p}</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt>E-mailben:</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            {emailNotes.map((n, i) => (
              <p key={n} className={i === emailNotes.length - 1 ? e.strong : undefined}>
                {n}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className={`wrap ${s.section}`} id="parkolas" aria-labelledby="parkolas-cim">
        <div className={s.split}>
          <figure className={e.mapFig}>
            <Image src="/img/terkep.jpg" alt="Légifotó: Daubner Cukrászda a Szépvölgyi út és a Pusztaszeri út sarkán, mögötte a parkoló" width={500} height={400} />
          </figure>
          <div>
            <h2 id="parkolas-cim" className={s.h2}>
              {parking.title}
            </h2>
            <p className={e.parkHighlight}>{parking.highlight}</p>
            <p>{parking.hours}</p>
            <p>{parking.limits}</p>
            <h3 className={s.h3}>Parkolási díj kedvezményét az alábbiak szerint veheti igénybe:</h3>
            <ol className={s.list}>
              {parking.steps.map((st) => (
                <li key={st}>{st}</li>
              ))}
            </ol>
          </div>
        </div>
        <h3 className={s.h3}>Díjszabás:</h3>
        <div className={s.tableScroll}>
          <table className={s.table}>
            <thead>
              <tr>
                {parking.pricing.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {parking.pricing.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td className={e.free}>{r[1]}</td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className={e.parkNotes}>
          {parking.pricing.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p>
          <a href={parking.image} target="_blank" rel="noreferrer">
            {parking.title} (teljes szabályzat)
          </a>
        </p>
      </section>

      <section className={`wrap ${s.section} ${s.split}`} aria-labelledby="higienia">
        <div>
          <h2 id="higienia" className={s.h2}>
            Higiéniai protokoll
          </h2>
          <ul className={s.list}>
            {hygiene.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <Image src="/img/higienia.jpg" alt="Az üzlet pultja plexi-falakkal, „Rendelés felvétel és kiadás” táblákkal" width={650} height={410} className={e.photo} />
      </section>

      <section className={`wrap ${s.section} ${e.docs}`} aria-labelledby="szabalyzatok">
        <article className={`${e.doc} ${e.docDark}`}>
          <h2 id="szabalyzatok" className={e.docTitle}>
            {whistleblowing.title}
          </h2>
          <p className={e.docText}>{whistleblowing.text}</p>
          <dl className={e.docMeta}>
            {[whistleblowing.issued, whistleblowing.effective].map((line) => {
              const [label, value] = line.split(": ");
              return (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              );
            })}
          </dl>
          <a href={whistleblowing.file} className={e.docButton} download>
            <span>Letöltés: {whistleblowing.fileLabel}</span>
            <small>{whistleblowing.fileMeta}</small>
          </a>
        </article>

        <article className={e.doc}>
          <h2 className={e.docTitle}>Panaszkezelési szabályzat</h2>
          <Link href="/panaszkezeles" className={e.docButton}>
            <span>Panaszkezelési szabályzat – Daubner Cukrászda Kft.</span>
          </Link>
          <div className={e.reportTeaser}>
            <p className={e.teaserLabel}>
              {energyReport.year} {energyReport.title}
            </p>
            <dl className={e.teaserStats}>
              <div>
                <dt>{energyReport.co2.title}</dt>
                <dd>{energyReport.co2.value}</dd>
              </div>
              <div>
                <dt>{energyReport.oak.title}</dt>
                <dd>{energyReport.oak.value}</dd>
              </div>
            </dl>
          </div>
          <a href="#energetikai-riport" className={`${e.docButton} ${e.docButtonEnd}`}>
            <span>
              {energyReport.year} {energyReport.title}
            </span>
          </a>
        </article>
      </section>

      <section className={`wrap ${s.section}`} id="energetikai-riport" aria-labelledby="energetikai-riport-cim">
        <EnergyReport />
      </section>
    </>
  );
}
