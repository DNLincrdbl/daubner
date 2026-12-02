"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { company, homeNotice, nav } from "@/data/site";
import { Inline } from "./RichText";
import s from "./Header.module.css";

// mobil menü: a csoportok, az önálló menüpontok egy „Kínálatunk” csoportban
const drawerGroups = (() => {
  const groups = nav.filter((n) => n.children).map((g) => ({ label: g.label, links: g.children! }));
  const singles = nav.filter((n) => !n.children).map((n) => ({ label: n.label, href: n.href! }));
  return [...groups.slice(0, 2), { label: "Kínálatunk", links: singles }, ...groups.slice(2)];
})();

const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

export function Header() {
  // görgetéskor a napellenző felhúzódik
  const rolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 60, () => false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const menuId = useId();

  // útvonalváltáskor a menük bezáródnak
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    // nyitott menünél a hírsáv eltűnik, a fejléc a képernyő tetején marad
    document.documentElement.toggleAttribute("data-menu-open", open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#tartalom" className="skip-link">
        Ugrás a tartalomra
      </a>
      <div className={s.notice}>
        <div className={`wrap ${s.noticeInner}`}>
          <span>
            <strong>{homeNotice.greeting}</strong> {homeNotice.text}
          </span>
          <span className={s.noticeLink}>
            <Inline text={homeNotice.link} />
          </span>
        </div>
      </div>
      <header className={s.header} data-rolled={rolled || undefined}>
        <div className={`wrap ${s.bar}`}>
          <Link href="/" className={s.logo} aria-label="Daubner Cukrászda – Alapíttatva 1901, főoldal">
            <span className={s.plaque}>
              <Image src="/img/daubner-logo.png" alt="" width={205} height={99} priority />
            </span>
          </Link>

          <nav className={s.nav} aria-label="Fő navigáció">
            <ul className={s.list}>
              {nav.map((item) =>
                item.children ? (
                  <li
                    key={item.label}
                    className={s.group}
                    data-open={openGroup === item.label || undefined}
                    onMouseEnter={() => setOpenGroup(item.label)}
                    onMouseLeave={() => setOpenGroup(null)}
                  >
                    <button
                      type="button"
                      className={s.groupBtn}
                      aria-expanded={openGroup === item.label}
                      onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                    >
                      {item.label}
                      <svg aria-hidden width="10" height="6" viewBox="0 0 10 6">
                        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </button>
                    <ul className={s.sub}>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href!}
                      className={s.top}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>


          <button
            type="button"
            className={s.burger}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Menü bezárása" : "Menü"}</span>
            <span aria-hidden className={s.burgerLines} data-open={open || undefined} />
          </button>
        </div>
        <div className={s.awning} aria-hidden />
      </header>

      <div
        id={menuId}
        className={`${s.drawer} on-dark`}
        data-open={open || undefined}
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
      >
        <nav aria-label="Mobil navigáció" className={`wrap ${s.drawerNav}`}>
          {drawerGroups.map((g, gi) => (
            <section key={g.label} className={s.drawerGroup} style={{ "--i": gi } as React.CSSProperties}>
              <p className={s.drawerLabel}>{g.label}</p>
              <ul>
                {g.links.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className={s.drawerContact} style={{ "--i": drawerGroups.length } as React.CSSProperties}>
            {company.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/-/g, "")}`}>
                {p}
              </a>
            ))}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
