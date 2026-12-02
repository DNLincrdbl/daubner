"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import s from "./CakeBoxes.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type BoxData = {
  key: string;
  title: string;
  href: string;
  paper: "rozsa" | "habcsok" | "majolika" | "zsolnay" | "meggy";
  images: string[];
};

/** Kínálat bento-rácsban: kategóriánként egy kártya, a termékfotók hoverre szétnyílnak. */
export function CakeBoxes({ boxes }: { boxes: BoxData[] }) {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(`.${s.card}`).forEach((card, i) => {
          gsap.from(card, {
            y: 60,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            delay: (i % 3) * 0.06,
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} className={s.bento}>
      {boxes.map((b, i) => (
        <li key={b.key} className={s.cell} data-slot={i}>
          <Link href={b.href} className={s.card} data-paper={b.paper}>
            <span className={s.title}>{b.title}</span>
            <span className={s.stack} aria-hidden>
              {b.images.slice(0, 3).map((src, j) => (
                <Image key={src} src={src} alt="" width={350} height={350} sizes="(min-width: 900px) 18vw, 40vw" className={s.img} data-i={j} />
              ))}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
