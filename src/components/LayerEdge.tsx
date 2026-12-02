// Csipkés szél – mint a tortapapír (csipketerítő) és a napellenző íves pereme.
// A LayerEdge a szekció tetejére kerül (felfelé domborodik),
// a GlazeDrip a szekció aljára (lefelé lóg), a szekció saját színével.

const SIZES = [36, 48, 28];

export function LayerEdge({
  color,
  variant = 0,
}: {
  color: string;
  variant?: 0 | 1 | 2;
  flip?: boolean;
}) {
  const w = SIZES[variant];
  return (
    <span
      aria-hidden
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: w / 2,
        transform: "translateY(calc(-100% + 1px))",
        background: `radial-gradient(circle at 50% 100%, ${color} ${w / 2 - 0.5}px, transparent ${w / 2}px) 50% 0 / ${w}px ${w / 2}px repeat-x`,
        pointerEvents: "none",
      }}
    />
  );
}

export function GlazeDrip({ color, size = 44 }: { color: string; size?: number }) {
  return (
    <span
      aria-hidden
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: size / 2,
        transform: "translateY(calc(100% - 1px))",
        background: `radial-gradient(circle at 50% 0, ${color} ${size / 2 - 0.5}px, transparent ${size / 2}px) 50% 0 / ${size}px ${size / 2}px repeat-x`,
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
  );
}
