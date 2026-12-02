# Daubner Cukrászda – új weboldal

Next.js 16 (App Router), TypeScript, GSAP + ScrollTrigger, Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Tartalom

Minden szöveg és kép a régi daubnercukraszda.hu oldalról származik.

- `src/data/catalog.json`: kategóriák, termékek, árak, szeletméretek, átvételi táblázatok, összetevők (gépi kinyerés)
- `src/data/pages.json`: szaloncukrok, tekercsek, panaszkezelési szabályzat (gépi kinyerés)
- `src/data/site.ts`: elérhetőségek, nyitvatartás, ünnepi időpontok, lábléc, valamint a régi oldalon csak képként szereplő plakátok (ünnepi rendelési információk, parkolási szabályzat) átírt szövege. Az árak és dátumok változásakor ezt a fájlt kell szerkeszteni.
- `public/img/`: a régi oldal képei

### Újrakinyerés a régi oldalról

```bash
python3 scripts/crawl.py ./_scrape                     # letöltés (oldalak + képek)
python3 scripts/extract.py ./_scrape .                 # catalog.json + public/img
python3 scripts/clean_images.py                        # fehér háttér / pára eltávolítása
```

## Dizájn

„A szelet keresztmetszete”: a paletta a pisztáciás csokimousse-szelet rétegeiből jön
(pisztácia `#a8b86b`, málna `#b3203f`, kakaó `#3a1d16`, marcipán `#f2d9b8`).
Betűk: Yeseva One (címek) és Hanken Grotesk (szöveg).
