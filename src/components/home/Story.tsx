"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Flourish } from "../Ornaments";
import s from "./Story.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A régi oldal bemutatkozó mondata, szavanként „beírva”, ahogy görgetünk. */
export function Story({ text, master, children }: { text: string; master: string; children?: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          `.${s.w}`,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: `.${s.text}`, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        gsap.from(`.${s.flourish}`, {
          scaleX: 0,
          ease: "none",
          scrollTrigger: { trigger: `.${s.flourish}`, start: "top 95%", end: "top 60%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`wrap ${s.root}`}>
      <Flourish className={s.flourish} />
      <p className={s.text}>
        {words.map((w, i) => (
          <span key={i} className={s.w}>
            {w}{" "}
          </span>
        ))}
      </p>
      <div className={s.foot}>
        <Image src="/img/daubner-gyorgy-cukraszmester.gif" alt={master} width={205} height={46} unoptimized className={s.master} />
        {children}
      </div>
    </div>
  );
}
