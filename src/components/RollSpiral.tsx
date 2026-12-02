// Bejgli keresztmetszet: tészta-spirál a töltelék színén.
const FILLINGS: [RegExp, string][] = [
  [/mák/i, "#2e2a33"],
  [/zserbó/i, "#5b3a22"],
  [/gesztenyés/i, "#6e4a33"],
  [/marcipános/i, "#d9a75e"],
  [/szilvás/i, "#4f1f35"],
  [/dió/i, "#7a5432"],
];

export function fillingColor(name: string) {
  return FILLINGS.find(([re]) => re.test(name))?.[1] ?? "#7a5432";
}

function spiralPath(turns = 3.4, r0 = 4, r1 = 44, steps = 220) {
  const pts: string[] = [];
  const max = turns * Math.PI * 2;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * max;
    const r = r0 + ((r1 - r0) * t) / max;
    pts.push(`${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}

const PATH = spiralPath();

export function RollSpiral({ name, className }: { name: string; className?: string }) {
  const fill = fillingColor(name);
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="49" fill="#c9833f" />
      <circle cx="50" cy="50" r="46" fill={fill} />
      <path d={PATH} fill="none" stroke="#f1d39a" strokeWidth="5.2" strokeLinecap="round" />
      {/zserbó/i.test(name) && <path d={PATH} fill="none" stroke="#e59a3a" strokeWidth="1.4" strokeDasharray="3 5" />}
    </svg>
  );
}
