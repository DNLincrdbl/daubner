"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./ProductVisual.module.css";

export function ProductVisual({ title, image, sliceImage }: { title: string; image: string | null; sliceImage: string | null }) {
  const [view, setView] = useState<"whole" | "slice">("whole");
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(x * 18).toFixed(2)}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  const src = view === "slice" && sliceImage ? sliceImage : image;

  return (
    <div className={s.root}>
      <div className={s.stage} onPointerMove={onMove} onPointerLeave={reset}>
        {/* porcelán tortaállvány csipkés tortapapírral */}
        <svg className={s.stand} viewBox="0 0 400 190" aria-hidden>
          <ellipse cx="200" cy="34" rx="176" ry="30" fill="var(--habcsok)" />
          <ellipse cx="200" cy="30" rx="158" ry="24" fill="none" stroke="var(--majolika)" strokeWidth="2.5" />
          <path d="M24 34c0 18 78 32 176 32s176-14 176-32v10c0 18-78 32-176 32S24 62 24 44Z" fill="#e7d3c8" />
          <path d="M170 74c4 30-4 66-34 86h128c-30-20-38-56-34-86Z" fill="var(--habcsok)" />
          <path d="M186 74c2 34-4 64-24 86" fill="none" stroke="#e7d3c8" strokeWidth="6" />
          <ellipse cx="200" cy="164" rx="86" ry="14" fill="var(--habcsok)" />
          <path d="M114 164c0 8 38 16 86 16s86-8 86-16v8c0 8-38 16-86 16s-86-8-86-16Z" fill="#e7d3c8" />
          <ellipse cx="200" cy="168" rx="70" ry="7" fill="none" stroke="var(--majolika)" strokeWidth="2" />
        </svg>
        <div ref={ref} className={s.tilt}>
          {src && (
            <Image
              key={src}
              src={src}
              alt={view === "slice" ? `${title}, szelet` : title}
              width={350}
              height={350}
              sizes="(min-width: 900px) 40vw, 90vw"
              priority
              className={s.img}
            />
          )}
        </div>
      </div>
      {image && sliceImage && (
        <div className={s.toggle} role="group" aria-label="Nézet">
          <button type="button" aria-pressed={view === "whole"} onClick={() => setView("whole")}>
            Egészben
          </button>
          <button type="button" aria-pressed={view === "slice"} onClick={() => setView("slice")}>
            Szelet
          </button>
        </div>
      )}
    </div>
  );
}
