"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Tulip } from "../Ornaments";
import s from "./ShopWindow.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type ShelfItem = { title: string; image: string; price?: string; href: string };

/**
 * A kirakat: szecessziós íves ablak, mögötte üvegpolcok a valódi szeletekkel és árcédulákkal.
 * Görgetésre közelebb lépünk az üveghez. Nincs GSAP pin (az áthelyezné a React által kezelt
 * DOM-ot): a szekció magas, a belseje CSS sticky, a ScrollTrigger csak scrubol.
 */
export function ShopWindow({
  shelves,
  founded,
  children,
}: {
  shelves: ShelfItem[][];
  founded: string;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const glass = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1) Nyitás: a cukrász sorban kirakja a szeleteket, az árcédulák lebillennek
        const intro = gsap.timeline({ delay: 0.1 });
        intro
          .from(`.${s.letter}`, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.035 })
          .from(`.${s.interior}`, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "expo.out" }, 0.15)
          .from(`.${s.item}`, { y: 24, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: { each: 0.045, from: "center" } }, 0.5)
          .from(`.${s.tag}`, { autoAlpha: 0, y: 8, duration: 0.8, ease: "power3.out", stagger: 0.04 }, 0.9);

        // 2) Görgetés: odalépünk a kirakathoz
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
          })
          .to(`.${s.sign}`, { yPercent: -70, autoAlpha: 0, duration: 0.6 }, 0)
          .to(`.${s.under}`, { autoAlpha: 0, y: 40, duration: 0.4 }, 0)
          .to(`.${s.facade}`, { scale: 1.9, yPercent: -14, duration: 1 }, 0)
          .to(`.${s.frameDeco}`, { autoAlpha: 0, duration: 0.5 }, 0.3);
      });
    },
    { scope: root },
  );

  // az üveg tükröződése követi a kurzort
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !glass.current) return;
    const r = glass.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    glass.current.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    glass.current.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    glass.current.style.setProperty("--px", (x - 0.5).toFixed(3));
  };

  return (
    <section ref={root} className={s.hero} aria-labelledby="hero-title">
      <div className={s.sticky}>
        <div className={s.facade}>
          <h1 id="hero-title" className={s.sign}>
            <span className={s.word} aria-label="Daubner">
              {"Daubner".split("").map((ch, i) => (
                <span key={i} className={s.letter} aria-hidden>
                  {ch}
                </span>
              ))}
            </span>
            <span className={s.subline}>
              <span className={s.word} aria-label="Cukrászda">
                {"Cukrászda".split("").map((ch, i) => (
                  <span key={i} className={s.letter} aria-hidden>
                    {ch}
                  </span>
                ))}
              </span>
              <span className={s.founded}>{founded}</span>
            </span>
          </h1>

          <div className={s.frame}>
            <Tulip className={`${s.frameDeco} ${s.keystone}`} />
            <div className={s.window} ref={glass} onPointerMove={onMove}>
              <div className={s.interior}>
                {shelves.map((row, r) => (
                  <ul key={r} className={s.shelf} style={{ "--depth": r } as React.CSSProperties}>
                    {row.map((it, i) => (
                      <li key={it.href + i} className={s.item}>
                        <Link href={it.href} className={s.itemLink}>
                          <Image
                            src={it.image}
                            alt=""
                            width={350}
                            height={350}
                            sizes="(min-width: 900px) 12vw, 30vw"
                            className={s.cake}
                            priority={r === 0}
                          />
                          <span className={s.tag}>
                            <span className={s.tagName}>{it.title}</span>
                            {it.price && <span className={`price ${s.tagPrice}`}>{it.price}</span>}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <div className={s.glare} aria-hidden />
            </div>
            <div className={`tiles ${s.sill}`} aria-hidden />
          </div>
        </div>
        {children && <div className={s.under}>{children}</div>}
      </div>
    </section>
  );
}
