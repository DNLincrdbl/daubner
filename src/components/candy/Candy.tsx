"use client";

import { useId } from "react";

// A csomagolás színe a régi oldal szövegéből: „(narancs színű csomagolásban)” stb.
export const WRAPPER_COLORS: Record<string, string> = {
  narancs: "#e8731c",
  arany: "#d4a52a",
  bézs: "#d8c19b",
  türkiz: "#1d9ea3",
  zöld: "#4f9a3b",
  piros: "#c81f30",
  barna: "#7a4423",
  kék: "#2b7ccf",
  rózsaszín: "#e0457d",
};

export function wrapperColors(wrapper: string) {
  return Object.keys(WRAPPER_COLORS)
    .filter((k) => wrapper.toLowerCase().includes(k))
    .map((k) => WRAPPER_COLORS[k]);
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  const r = c(n >> 16),
    g = c((n >> 8) & 255),
    b = c(n & 255);
  return `rgb(${r} ${g} ${b})`;
}

// Fodros celofánvég: legyező alakú csíkok
function Fringe({ side, id }: { side: "l" | "r"; id: string }) {
  const blades = Array.from({ length: 9 }, (_, i) => {
    const t = (i - 4) / 4; // -1..1
    const y = 40 + t * 30;
    const x = 4 + Math.abs(t) * 9;
    return `M48 ${40 + t * 3} L${x} ${y - 4} L${x + 3} ${y + 4} Z`;
  });
  return (
    <g transform={side === "r" ? "translate(200 0) scale(-1 1)" : undefined} className="fringe">
      {blades.map((d, i) => (
        <path key={i} d={d} fill={`url(#${id}-tissue)`} stroke="rgb(58 29 22 / .18)" strokeWidth=".6" />
      ))}
      <path d="M46 33 L58 36 L58 44 L46 47 Z" fill={`url(#${id}-tissue)`} stroke="rgb(58 29 22 / .2)" strokeWidth=".6" />
    </g>
  );
}

export function Candy({ color, className, title }: { color: string; className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 80" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(color, 0.28)} />
          <stop offset=".28" stopColor={color} />
          <stop offset=".55" stopColor={shade(color, -0.18)} />
          <stop offset=".78" stopColor={shade(color, 0.1)} />
          <stop offset="1" stopColor={shade(color, -0.25)} />
        </linearGradient>
        <linearGradient id={`${id}-tissue`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="1" stopColor="#e9e2d2" />
        </linearGradient>
      </defs>
      <Fringe side="l" id={id} />
      <Fringe side="r" id={id} />
      {/* fóliás test */}
      <path
        d="M58 30 C70 18 130 18 142 30 C148 36 148 44 142 50 C130 62 70 62 58 50 C52 44 52 36 58 30 Z"
        fill={`url(#${id}-foil)`}
      />
      {/* gyűrődések a fólián */}
      <path d="M72 24 L80 56 M96 21 L92 59 M118 22 L124 58" stroke={shade(color, 0.35)} strokeOpacity=".45" strokeWidth="1.2" fill="none" />
      <path d="M84 23 L88 57 M108 21 L106 59 M130 25 L134 54" stroke={shade(color, -0.3)} strokeOpacity=".35" strokeWidth="1" fill="none" />
      <ellipse cx="96" cy="29" rx="26" ry="3.2" fill="#fff" opacity=".42" />
    </svg>
  );
}
