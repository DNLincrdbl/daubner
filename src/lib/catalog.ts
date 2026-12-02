import raw from "@/data/catalog.json";
import pagesRaw from "@/data/pages.json";

export type Size = { slices: string; price: string };
export type Pickup = { order: string; pickup: string };

export type Product = {
  slug: string;
  legacySlug: string;
  title: string;
  category: string | null;
  image: string | null;
  sliceImage: string | null;
  price?: string;
  sizes: Size[];
  pickup?: Pickup[];
  table?: string[][][];
  body: string[];
};

export type ListItem = {
  title: string;
  slug?: string;
  image: string | null;
  sliceImage: string | null;
  price?: string;
  sizes?: string[];
};

export type Category = {
  key: string;
  title: string;
  intro: string[];
  items: ListItem[];
};

type RawProduct = Omit<Product, "slug" | "legacySlug"> & { slug: string };
type RawCatalog = {
  categories: (Omit<Category, "items"> & { items: (ListItem & { slug?: string })[] })[];
  products: Record<string, RawProduct>;
};

const data = raw as unknown as RawCatalog;

// A régi oldalon a hiányzó szeletképet egy „nincs tortaszelet kép” rajz jelölte.
const img = (src: string | null | undefined) => (!src || src.includes("nincstortaszeletkep") ? null : src);

export function slugify(input: string) {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Régi (Drupal) slug -> új, olvasható slug a termék nevéből
const legacyToSlug = new Map<string, string>();
const used = new Set<string>();
for (const [legacy, p] of Object.entries(data.products)) {
  let s = slugify(p.title.split(" - ")[0]);
  if (used.has(s)) s = `${s}-${slugify(legacy)}`;
  used.add(s);
  legacyToSlug.set(legacy, s);
}

export const products: Product[] = Object.entries(data.products).map(([legacy, p]) => ({
  ...p,
  image: img(p.image),
  sliceImage: img(p.sliceImage),
  title: p.title.trim(),
  legacySlug: legacy,
  slug: legacyToSlug.get(legacy)!,
}));

const bySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string) {
  return bySlug.get(slug);
}

export function resolveLegacy(legacy: string) {
  return legacyToSlug.get(legacy);
}

// Belső linkek átírása a szövegekben: /termek/<régi slug> -> /termek/<új slug>
export function rewriteHref(href: string) {
  const m = href.match(/^\/termek\/(.+)$/);
  if (m) {
    const s = legacyToSlug.get(m[1]);
    return s ? `/termek/${s}` : href;
  }
  return href;
}

export const categoryMeta: Record<string, { short: string; color: string }> = {
  tortak: { short: "Torták", color: "malna" },
  szeletek: { short: "Szeletek", color: "kakao" },
  parfetortak: { short: "Parfétorták", color: "pisztacia" },
  "talkas-parfek": { short: "Tálkás parfék", color: "malna" },
  "sos-sutodei-termekek": { short: "Sós sütödei termékek", color: "kakao" },
  "edes-sutodei-termekek": { short: "Édes sütödei termékek", color: "pisztacia" },
  "diszdobozos-edessegek": { short: "Díszdobozos édességek", color: "malna" },
};

export const categories: Category[] = data.categories.map((c) => ({
  ...c,
  items: c.items.map((i) => ({
    ...i,
    image: img(i.image),
    sliceImage: img(i.sliceImage),
    title: i.title.trim(),
    slug: i.slug ? legacyToSlug.get(i.slug) : undefined,
  })),
}));

export function getCategory(key: string) {
  return categories.find((c) => c.key === key);
}

export function categoryOf(p: Product) {
  return categories.find((c) => c.key === p.category);
}

// Különleges oldalak tartalma
type Candy = {
  name: string;
  wrapper: string;
  note?: string;
  price: string;
  ingredients: string;
  allergens: string;
  traces: string;
  nutrition: string;
};
type Roll = {
  name: string;
  price: string;
  weight: string;
  desc: string;
  mark?: string;
  keeps: string;
  slug: string;
};
type Pages = {
  szaloncukrok: { intro: string[]; allergyNote: string; candies: Candy[] };
  tekercsek: { subtitle: string; intro: string[]; rolls: Roll[]; outro: string[] };
  panasz: string[];
};
export const pages = pagesRaw as Pages;
export type { Candy, Roll };

export function formatPrice(p?: string) {
  if (!p) return "";
  return p.replace(/\s+/g, " ").trim();
}
