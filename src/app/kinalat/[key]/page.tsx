import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryNav } from "@/components/product/CategoryNav";
import { ProductCard } from "@/components/product/ProductCard";
import { Paragraphs } from "@/components/RichText";
import { categories, getCategory } from "@/lib/catalog";
import s from "../kinalat.module.css";

export function generateStaticParams() {
  return categories.map((c) => ({ key: c.key }));
}

export async function generateMetadata(props: PageProps<"/kinalat/[key]">): Promise<Metadata> {
  const { key } = await props.params;
  const c = getCategory(key);
  return c ? { title: c.title, description: c.intro[0]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } : {};
}

export default function Page(props: PageProps<"/kinalat/[key]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "80vh" }} />}>
      <CategoryPage params={props.params} />
    </Suspense>
  );
}

async function CategoryPage({ params }: { params: PageProps<"/kinalat/[key]">["params"] }) {
  const { key } = await params;
  const c = getCategory(key);
  if (!c) notFound();

  return (
    <>
      <header className={`wrap ${s.head}`}>
        <CategoryNav active={c.key} />
        <div className={s.headGrid}>
          <h1 className={s.title}>{c.title}</h1>
          <div className={s.intro}>
            <Paragraphs items={c.intro} />
          </div>
        </div>
      </header>
      <section className={`on-dark ${s.case}`} aria-label={c.title}>
        <ul className={`wrap ${s.grid}`}>
          {c.items.map((item, i) => (
            <li key={item.title + i}>
              <ProductCard item={item} priority={i < 4} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
