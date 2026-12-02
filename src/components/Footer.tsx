import Image from "next/image";
import Link from "next/link";
import { company, footer, nav } from "@/data/site";
import s from "./Footer.module.css";

export function Footer() {
  // a menücsoportok oszlopokba; az önálló menüpontok a „Kínálat” csoportba kerülnek
  const groups = nav.filter((n) => n.children);
  const singles = nav.filter((n) => !n.children).map((n) => ({ label: n.label, href: n.href! }));
  const columns = [
    ...groups.slice(0, 2).map((g) => ({ label: g.label, links: g.children! })),
    { label: "Kínálatunk", links: singles },
    ...groups.slice(2).map((g) => ({ label: g.label, links: g.children! })),
  ];
  columns[columns.length - 1].links = [...columns[columns.length - 1].links, { label: "Panaszkezelési szabályzat", href: "/panaszkezeles" }];

  return (
    <footer className={`on-dark ${s.footer}`}>
      <div className={`wrap ${s.top}`}>
        <div className={s.brand}>
          <span className={s.plaque}>
            <Image src="/img/daubner-logo.png" alt="Daubner Cukrászda – Alapíttatva 1901." width={205} height={99} />
          </span>
          <address className={s.contact}>
            <span>{company.address}</span>
            {company.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/-/g, "")}`}>
                {p}
              </a>
            ))}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </address>
          <p className={s.hours}>{footer.lines[0].split("Nyitvatartás: ")[1]}</p>
        </div>

        <nav aria-label="Lábléc navigáció" className={s.cols}>
          {columns.map((c) => (
            <div key={c.label} className={s.col}>
              <h2 className={s.colTitle}>{c.label}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`wrap ${s.notes}`}>
        {footer.small.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>

      <p className={s.wordmark} aria-hidden>
        Daubner
      </p>

      <div className={`wrap ${s.bottom}`}>
        <span>{footer.copyright}</span>
        <span>{company.founded}</span>
      </div>
    </footer>
  );
}
