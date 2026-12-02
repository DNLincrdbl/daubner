"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Candy, wrapperColors } from "../candy/Candy";
import s from "./CandyBelt.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type BeltCandy = { name: string; wrapper: string };

/**
 * Cukorszalag: a szaloncukor-ízek végtelen szalagon futnak; a görgetés sebessége
 * felgyorsítja és megdönti őket (sebességfüggő marquee).
 */
export function CandyBelt({ candies }: { candies: BeltCandy[] }) {
  const root = useRef<HTMLDivElement>(null);
  const items = candies.map((c) => ({ label: c.name.replace(/ szaloncukor.*/, ""), color: wrapperColors(c.wrapper)[0] ?? "#c81f30" }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(`.${s.track}`, { xPercent: -50, ease: "none", duration: 38, repeat: -1 });
        const skew = gsap.quickTo(`.${s.item}`, "skewX", { duration: 0.5, ease: "power3.out" });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            dir = self.direction;
            const boost = Math.min(Math.abs(v) / 250, 7);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.4, delay: 0.25, ease: "power3.out" });
            skew(gsap.utils.clamp(-14, 14, -v / 220));
            gsap.delayedCall(0.15, () => skew(0));
          },
        });
        return () => st.kill();
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) =>
    items.map((c, i) => (
      <li key={`${hidden}-${i}`} className={s.item} aria-hidden={hidden || undefined}>
        <Candy color={c.color} className={s.candy} />
        <span className={s.label}>{c.label}</span>
      </li>
    ));

  return (
    <div ref={root} className={s.belt}>
      <Link href="/szaloncukrok" className={s.link} aria-label="Szaloncukrok">
        <ul className={s.track}>
          {row(false)}
          {row(true)}
        </ul>
      </Link>
    </div>
  );
}
