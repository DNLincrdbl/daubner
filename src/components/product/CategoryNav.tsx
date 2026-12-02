import Link from "next/link";
import { categories } from "@/lib/catalog";
import s from "./CategoryNav.module.css";

export function CategoryNav({ active }: { active?: string }) {
  const items = [
    ...categories.slice(0, 2).map((c) => ({ key: c.key, title: c.title })),
    { key: "kiegeszitok", title: "Kiegészítők" },
    ...categories.slice(2).map((c) => ({ key: c.key, title: c.title })),
  ];
  return (
    <nav aria-label="Kategóriák" className={s.nav}>
      <ul>
        {items.map((c) => (
          <li key={c.key}>
            <Link href={`/kinalat/${c.key}`} aria-current={c.key === active ? "page" : undefined}>
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
