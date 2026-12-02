import { energyReport as r } from "@/data/site";
import s from "./EnergyReport.module.css";

const COLORS = ["var(--zsolnay-3)", "var(--majolika)", "var(--meggy)", "var(--rez)"];

/** Fánkdiagram SVG-ben; a szeleteket a kerület mentén rajzoljuk. */
function Donut({ parts, colors, label }: { parts: { label: string; value: number }[]; colors: string[]; label: string }) {
  const R = 40;
  const C = 2 * Math.PI * R;
  // a szeletek kezdőpontjai előre kiszámolva
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, p) => sum + (p.value / 100) * C, 0));
  return (
    <figure className={s.chart}>
      <svg viewBox="0 0 100 100" className={s.donut} role="img" aria-label={`${label}: ${parts.map((p) => `${p.label} ${p.value}%`).join(", ")}`}>
        {parts.map((p, i) => {
          const len = (p.value / 100) * C;
          return (
            <circle
              key={p.label}
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke={colors[i]}
              strokeWidth="16"
              strokeDasharray={`${Math.max(len - 0.8, 0)} ${C}`}
              strokeDashoffset={-starts[i]}
              transform="rotate(-90 50 50)"
            />
          );
        })}
      </svg>
      <figcaption>
        <ul className={s.legend}>
          {parts.map((p, i) => (
            <li key={p.label}>
              <span className={s.swatch} style={{ background: colors[i] }} />
              <span>{p.label}</span>
              <span className={s.pct}>{p.value}%</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

export function EnergyReport() {
  return (
    <div className={s.report}>
      <header className={s.head}>
        <span className={s.year}>{r.year}</span>
        <h2 id="energetikai-riport-cim" className={s.title}>
          {r.title}
        </h2>
      </header>

      <div className={s.grid}>
        <section className={`${s.card} ${s.company}`}>
          <h3>{r.company.name}</h3>
          {r.company.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </section>

        {r.consumption.map((c) => (
          <section key={c.label} className={`${s.card} ${s.stat}`}>
            <h3>{c.label}</h3>
            <p className={s.big}>{c.value}</p>
          </section>
        ))}

        <section className={`${s.card} ${s.half}`}>
          <h3>{r.byArea.title}</h3>
          <Donut parts={r.byArea.parts} colors={COLORS} label={r.byArea.title} />
        </section>
        <section className={`${s.card} ${s.half}`}>
          <h3>{r.balance.title}</h3>
          <Donut parts={r.balance.parts} colors={["var(--tinta)", "var(--rozsa-3)", "var(--majolika)", "var(--zsolnay-3)"]} label={r.balance.title} />
        </section>

        <section className={`${s.card} ${s.dark} ${s.half}`}>
          <h3>{r.co2.title}</h3>
          <p className={s.huge}>{r.co2.value}</p>
        </section>
        <section className={`${s.card} ${s.dark} ${s.half}`}>
          <h3>{r.oak.title}</h3>
          <p className={s.huge}>{r.oak.value}</p>
          <p className={s.muted}>{r.oak.text}</p>
        </section>

        <section className={`${s.card} ${s.full}`}>
          <h3>{r.awareness.title}</h3>
          <dl className={s.reach}>
            {[r.awareness.passive, r.awareness.active].map((x) => (
              <div key={x.label}>
                <dt>{x.label.replace(":", "")}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
          </dl>
          <p>{r.awareness.intro}</p>
          <div className={s.topics}>
            {r.awareness.topics.map((t) => (
              <div key={t.title}>
                <h4>{t.title}</h4>
                <ul className={s.chips}>
                  {t.text.split(", ").map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={`${s.card} ${s.full}`}>
          <h3>{r.investments.title}</h3>
          <p>{r.investments.text}</p>
        </section>
      </div>
    </div>
  );
}
