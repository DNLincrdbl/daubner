import Link from "next/link";
import s from "./info.module.css";

export default function NotFound() {
  return (
    <section className={`wrap ${s.head}`} style={{ minHeight: "50vh" }}>
      <h1 className={s.titleSmall}>Ez az oldal nem található.</h1>
      <p className={s.lead}>
        <Link href="/">Daubner Cukrászda – főoldal</Link>
      </p>
    </section>
  );
}
