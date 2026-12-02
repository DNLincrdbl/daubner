import Link from "next/link";
import { Fragment } from "react";
import { rewriteHref } from "@/lib/catalog";

// A kinyert szövegekben a linkek [szöveg](href) formában szerepelnek.
const LINK_SOURCE = String.raw`\[([^\]]+)\]\(([^)]+)\)`;

export function Inline({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  const LINK = new RegExp(LINK_SOURCE, "g");
  let k = 0;
  while ((m = LINK.exec(text))) {
    if (m.index > last) out.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    const href = rewriteHref(m[2]);
    const external = /^(https?:|mailto:)/.test(href) || href.startsWith("/docs/");
    out.push(
      external ? (
        <a key={k++} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
          {m[1]}
        </a>
      ) : (
        <Link key={k++} href={href}>
          {m[1]}
        </Link>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

export function Paragraphs({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} className={className}>
          {p.split("\n").map((line, j, arr) => (
            <Fragment key={j}>
              <Inline text={line} />
              {j < arr.length - 1 && <br />}
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
