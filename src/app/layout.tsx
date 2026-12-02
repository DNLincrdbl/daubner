import type { Metadata, Viewport } from "next";
import { Elsie, Instrument_Sans, Syne } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { about } from "@/data/site";
import "./globals.css";

// Elsie: a szecessziós cégfelirat (csak a „Daubner” tábla);
// Syne: széles, mai címbetű; Instrument Sans: szövegbetű
const elsie = Elsie({
  weight: ["900"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-elsie",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  variable: "--font-syne",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.daubnercukraszda.hu"),
  title: {
    default: "Daubner Cukrászda – Alapíttatva 1901",
    template: "%s – Daubner Cukrászda",
  },
  description: about,
  keywords: [
    "Daubner Cukrászda",
    "Budapest",
    "Daubner György",
    "cukrászmester",
    "Daubner Béla",
    "Orosháza",
    "Alapíttatva 1901",
    "édes",
    "sós",
    "sütemények",
    "torták",
    "édességek",
    "esküvői",
    "parfé",
  ],
  openGraph: {
    title: "Daubner Cukrászda – Alapíttatva 1901",
    description: about,
    locale: "hu_HU",
    type: "website",
    images: ["/img/daubner-08-25-7-1000px.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#12403b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${elsie.variable} ${syne.variable} ${instrument.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main id="tartalom">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
