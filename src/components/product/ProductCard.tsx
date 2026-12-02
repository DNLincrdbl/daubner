import Image from "next/image";
import Link from "next/link";
import type { ListItem } from "@/lib/catalog";
import s from "./ProductCard.module.css";

export function ProductCard({ item, priority }: { item: ListItem; priority?: boolean }) {
  const inner = (
    <>
      <span className={s.visual}>
        {item.image && (
          <Image
            src={item.image}
            alt=""
            width={350}
            height={350}
            sizes="(min-width: 1100px) 22vw, (min-width: 640px) 33vw, 50vw"
            className={s.img}
            priority={priority}
          />
        )}
        {item.sliceImage && (
          <Image
            src={item.sliceImage}
            alt=""
            width={350}
            height={350}
            sizes="(min-width: 1100px) 22vw, (min-width: 640px) 33vw, 50vw"
            className={`${s.img} ${s.slice}`}
          />
        )}
      </span>
      <span className={s.tag}>
        <span className={s.name}>{item.title}</span>
        {item.price && <span className={`price ${s.price}`}>{item.price}</span>}
        {item.sizes && item.sizes.length > 0 && (
          <span className={s.sizes}>
            {item.sizes.map((z) => (
              <span key={z} className="price">
                {z}
              </span>
            ))}
          </span>
        )}
      </span>
    </>
  );
  return item.slug ? (
    <Link href={`/termek/${item.slug}`} className={`${s.card} ${item.sliceImage ? s.hasSlice : ""}`}>
      {inner}
    </Link>
  ) : (
    <div className={s.card}>{inner}</div>
  );
}
