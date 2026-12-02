import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductVisual } from "@/components/product/ProductVisual";
import { ProductCard } from "@/components/product/ProductCard";
import { Inline } from "@/components/RichText";
import { categoryOf, getProduct, products } from "@/lib/catalog";
import s from "./product.module.css";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/termek/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.body[0]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    openGraph: p.image ? { images: [p.image] } : undefined,
  };
}

export default function Page(props: PageProps<"/termek/[slug]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "80vh" }} />}>
      <ProductPage params={props.params} />
    </Suspense>
  );
}

async function ProductPage({ params }: { params: PageProps<"/termek/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = categoryOf(p);
  const related = cat?.items.filter((i) => i.slug !== p.slug && i.image).slice(0, 4) ?? [];

  const [first, ...rest] = p.body;
  const feature = first?.startsWith("Jellemző:") ? first.replace(/^Jellemző:\s*/, "") : null;
  const paragraphs = feature ? rest : p.body;

  return (
    <>
      <article className={`wrap ${s.grid}`}>
        <div className={s.visual}>
          <ProductVisual title={p.title} image={p.image} sliceImage={p.sliceImage} />
        </div>

        <div className={s.info}>
          {cat && (
            <Link href={`/kinalat/${cat.key}`} className={s.back}>
              {cat.title}
            </Link>
          )}
          <h1 className={s.title}>{p.title}</h1>

          {(p.price || p.sizes.length > 0) && (
            <div className={s.prices}>
              {p.price && <p className={`price ${s.price}`}>{p.price}</p>}
              {p.sizes.length > 0 && (
                <dl className={s.sizes}>
                  {p.sizes.map((z) => (
                    <div key={z.slices} className={s.size}>
                      <dt>
                        <span className={s.sizeNum}>{z.slices}</span> szelet
                      </dt>
                      <dd className="price">{z.price}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}

          {feature && (
            <p className={s.feature}>
              <span className={s.featureLabel}>Jellemző:</span> {feature}
            </p>
          )}

          <div className={s.body}>
            {paragraphs.map((t, i) => (
              <p key={i}>
                <Inline text={t} />
              </p>
            ))}
          </div>

          {p.pickup && p.pickup.length > 0 && (
            <section className={s.pickup} aria-labelledby="atvetel">
              <h2 id="atvetel" className="sr-only">
                Leghamarabbi elvitel napja
              </h2>
              <div className={s.pickupHead} aria-hidden>
                <span>Ha a rendelés napja:</span>
                <span>Leghamarabbi elvitel napja:</span>
              </div>
              <ol className={s.pickupList}>
                {p.pickup.map((r) => (
                  <li key={r.order}>
                    <span className={s.orderDay}>
                      <span className="sr-only">Ha a rendelés napja: </span>
                      {r.order}
                    </span>
                    <svg aria-hidden viewBox="0 0 48 12" className={s.pickupArrow}>
                      <path d="M0 6h44m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <span className={s.pickupDay}>{r.pickup}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {p.table && p.table.length > 0 && (
            <details className={s.details}>
              <summary>Összetevők, allergének, tápérték</summary>
              <div className={s.detailsBody}>
                {p.table.map((row, i) =>
                  row.map((cell, j) => (
                    <div key={`${i}-${j}`} className={s.cell}>
                      {cell.map((line, k) => (
                        <p key={k}>
                          <Inline text={line} />
                        </p>
                      ))}
                    </div>
                  )),
                )}
              </div>
            </details>
          )}
        </div>
      </article>

      {related.length > 0 && cat && (
        <section className={`on-dark ${s.related}`} aria-labelledby="tovabbi">
          <div className="wrap">
          <div className={s.relatedHead}>
            <h2 id="tovabbi" className={s.h2}>
              {cat.title}
            </h2>
            <Link href={`/kinalat/${cat.key}`}>Tovább</Link>
          </div>
          <ul className={s.relatedGrid}>
            {related.map((i) => (
              <li key={i.title}>
                <ProductCard item={i} />
              </li>
            ))}
          </ul>
          </div>
        </section>
      )}
    </>
  );
}
