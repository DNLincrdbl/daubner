// Minden szöveg a régi daubnercukraszda.hu oldalról származik (szöveges oldalak,
// meta leírás, lábléc, valamint a képként feltöltött plakátok átirata).

export const company = {
  name: "Daubner Cukrászda Kft",
  fullName: "Daubner Cukrászda Kft.",
  address: "1025 Budapest, Szépvölgyi út 50.",
  taxNumber: "11919957-2-41",
  registry: "01-09-683282",
  phones: ["+36-20-329-8952", "+36-20-329-8950"],
  email: "rendeles@daubnercukraszda.hu",
  mapsUrl: "https://goo.gl/maps/VM3Qr",
  founded: "Alapíttatva 1901.",
  master: "Daubner György cukrászmester",
};

// <meta name="description"> a régi főoldalról
export const about =
  "A Daubner Béla által, 1901-ben, Orosházán alapíttatott Cukrászda, immáron több mint 110 éve, hagyományosan, jelenleg Daubner György cukrászmester, budapesti, Szépvölgyi úti megújult üzletében várja minden kedves vendégét.";

export const homeNotice = {
  greeting: "Kedves Vendégeink!",
  text: "Szerdától vasárnapig, 9-19 óráig várjuk Önöket!",
  link: "Ünnepi nyitvatartásunkról [ide](/elerhetosegek#unnepi-nyitvatartas) kattintva tájékozódhatnak.",
};

export const homeBlocks = [
  {
    title: "Tekercsek",
    text: "Tekintse meg tekercskínálatunkat és rendelési információinkat!",
    href: "/tekercsek",
    image: "/img/bejgli1-0.png",
  },
  {
    title: "Szaloncukrok",
    text: "Fedezze fel ünnepi kínálatunkat, és olvassa el a rendeléssel kapcsolatos információkat!",
    href: "/szaloncukrok",
    image: "/img/szaloncukor-celofanban.png",
  },
  {
    title: "Dobozos édességek",
    text: "Ismerje meg dobozos édességeinket!",
    href: "/kinalat/diszdobozos-edessegek",
    image: "/img/habkaika-kis-dobozban-2.png",
  },
];

export const weekHours = [
  { day: "Hétfő", short: "H", value: "ZÁRVA", open: false },
  { day: "Kedd", short: "K", value: "ZÁRVA", open: false },
  { day: "Szerda", short: "Sze", value: "9-19 óráig", open: true },
  { day: "Csütörtök", short: "Cs", value: "9-19 óráig", open: true },
  { day: "Péntek", short: "P", value: "9-19 óráig", open: true },
  { day: "Szombat", short: "Szo", value: "9-19 óráig", open: true },
  { day: "Vasárnap", short: "V", value: "9-19 óráig", open: true },
];

export const holidayHours = {
  title: "Ünnepi nyitvatartás 2026/2027",
  columns: ["Nyitvatartás", "Rendeléskiadás"],
  rows: [
    { date: "December 21.", day: "Hétfő", open: "9:00-19:00", pickup: "9:00-18:00" },
    { date: "December 22.", day: "Kedd", open: "9:00-19:00", pickup: "9:00-18:00" },
    { date: "December 23.", day: "Szerda", open: "9:00-19:00", pickup: "9:00-18:00" },
    { date: "December 24.", day: "Csütörtök", open: "9:00-13:00", pickup: "9:00-12:00" },
    { date: "December 25.", day: "Péntek", open: "ZÁRVA", pickup: null },
    { date: "December 26.", day: "Szombat", open: "ZÁRVA", pickup: null },
    { date: "December 27.", day: "Vasárnap", open: "9:00-19:00", pickup: "12:00-15:00" },
    { date: "December 28.", day: "Hétfő", open: "ZÁRVA", pickup: null },
    { date: "December 29.", day: "Kedd", open: "ZÁRVA", pickup: null },
    { date: "December 30.", day: "Szerda", open: "9:00-19:00", pickup: "12:00-18:00" },
    { date: "December 31.", day: "Csütörtök", open: "9:00-16:00", pickup: "9:00-15:00" },
    { date: "Január 1.", day: "Péntek", open: "ZÁRVA", pickup: null },
    { date: "Január 2.", day: "Szombat", open: "9:00-19:00", pickup: "12:00-18:00" },
    { date: "Január 3.", day: "Vasárnap", open: "9:00-19:00", pickup: "9:00-15:00" },
  ],
};

export const pickupNotes = [
  "Kérjük Önöket, hogy a rendelt termék átvételekor szíveskedjenek ellenőrizni, hogy a rendelésüknek megfelelő terméket veszik-e át.",
  "Amennyiben a termékért nem a megrendelő érkezik, kérjük, gondoskodjanak arról, hogy az átvevő előzetesen pontos tájékoztatást kapjon a megrendelt termékről, így biztosítva a megfelelő termék átvételét.",
  "Pénztártól való távozás után reklamációt nem fogadunk el!",
  "Köszönjük szíves együttműködésüket és megértésüket!",
];

export const emailNotes = [
  "Felhívjuk szíves figyelmüket, hogy e-mailes rendeléseiket hétfőnként és keddenként nem áll módunkban feldolgozni!",
  "E-mailes rendeléseiket szerdától vasárnapig 9:00 -19:00-ig dolgozzuk fel, beérkezési sorrendben.",
  "Mivel nagyon sok e-mail érkezik előfordulhat, hogy csak pár napon belül tudunk válaszolni.",
  "Kérjük, ezt vegyék figyelembe a rendelés leadásakor!",
  "Minden rendelésről visszaigazolást küldünk.",
  "A megrendelt termékeket csak az üzletben tudják átvenni!",
];

export const hygiene = [
  "Cukrászdánk elhivatottan küzd az új típusú koronavírusos megbetegedés ellen.",
  "Pultjaink plexi-falakkal vannak felszerelve.",
  "Süteményeinket a HACCP előírásnak megfelelő környezetben készítjük.",
  "Az eladók higiéniai okokból (vissza) hozott dobozba nem csomagolhatják az üzletben értékesített termékeket.",
  "Üzletünk vendégterében két nagy teljesítményű „Fakir Vigor” típusú ionos légtisztító készülék üzemel a nap 24 órájában.",
  "A cukrászdában található pultok, asztalok, kilincsek rendszeres fertőtlenítésen esnek át.",
  "Megkérjük Tisztelt Vendégeinket, hogy részesítsék előnyben az érintésmentes bankkártyás fizetést.",
];

export const whistleblowing = {
  title: "Belső visszaélés-bejelentési szabályzat",
  text: "A Daubner Cukrászda Kft. a panaszokról, a közérdekű bejelentésekről, valamint a visszaélések bejelentésével összefüggő szabályokról szóló 2023. évi XXV. törvény (Panasztörvény), a Munka Törvénykönyve 9. § (2) bekezdésében foglaltak figyelembevételével, belső visszaélés-bejelentési rendszert (továbbiakban bejelentési rendszer) hoz létre, amelynek keretei között bejelentés tehető.",
  issued: "Kiadás dátuma: 2023. 12. 11.",
  effective: "Hatálybalépés dátuma: 2023. 12. 17.",
  file: "/docs/belso-visszaeles-bejelentesi-szabalyzat.pdf",
  fileLabel: "Belső visszaélés-bejelentési szabályzat",
  fileMeta: "(PDF, 167 KB, 13 oldal)",
};

// A parkolási szabályzat képének átirata (kivonat) – a teljes szabályzat képként is elérhető.
export const parking = {
  title: "Daubner Cukrászda parkolási szabályzat",
  image: "/img/parkolasi-szabalyzat.png",
  highlight: "A Daubner Cukrászdában történő vásárlással Ön 40 perc díjmentes parkolásra jogosult.",
  hours: "A parkoló nyitvatartási ideje: minden nap 09:00-19:00.",
  limits:
    "A parkolóban magasság és hosszúság korlátozás van érvényben. 2 méternél magasabb, illetőleg 5 méternél hosszabb gépjármű a parkolót nem használhatja. Motorkerékpárral érkezők parkolás céljára a kijelölt helyen, a bejárattól balra eső parkolóhelyet vehetik igénybe.",
  steps: [
    "Feltétlenül vigye magával az üzletterébe a parkolójegyét!",
    "Amennyiben vonalkóddal ellátott nyugtát kapott, a kedvezményt a fizetőautomatánál kell érvényesítenie. Amennyiben olyan nyugtát kapott a pénztárnál, amelyen vonalkód nem szerepel, a kezelőnek adja át parkolójegyét, aki a rajta szereplő vonalkódot leolvassa és a kedvezményt jóváírja.",
    "A parkolóból való távozás előtt keresse meg a fizetőautomatát.",
    "Először a parkolójegyét olvastassa le! Ha a kijelzőn az ’érvényes, kihajthat’ felirat jelenik meg, a gépjárművével elhagyhatja a parkolót.",
    "Ha a kijelzőn fizetendő összeg jelenik meg, olvastassa le a pénztárnál kapott nyugtán szereplő vonalkódot. Ha a kijelzőn ’érvényes, kihajthat’ felirat jelenik meg, távozhat.",
  ],
  pricing: {
    columns: ["Behajtástól számított idő", "Vásárló számára", "Parkoló használat vásárlás nélkül"],
    rows: [
      ["0-5 perc", "ingyenes", "ingyenes"],
      ["5-20 perc", "ingyenes", "500 Ft"],
      ["20-40 perc", "ingyenes", "1000 Ft"],
      ["40-60 perc", "200 Ft", "1200 Ft"],
      ["60-80 perc", "400 Ft", "1400 Ft"],
    ],
    notes: [
      "80 perc után minden megkezdett 20 perc 800 Ft",
      "Elveszett jegy pótdíja: 5400 Ft",
      "A fizetést követően a parkoló elhagyására biztosított türelmi idő: 5 perc",
    ],
  },
};

export const footer = {
  lines: [
    "Daubner Cukrászda Kft., 1025 Budapest, Szépvölgyi út 50., Nyitvatartás: Hétfő, kedd zárva! Szerdától vasárnapig 9-19 óráig.",
    "Információ és rendelésfelvétel: Tel.: (+36-20) 329-8952, (+36-20) 329-8950.",
  ],
  small: [
    "Üzletünkben bankkártyás fizetés is lehetséges! Áraink tájékoztató jellegűek, a változtatás jogát fenntartjuk.",
    "A weboldalon esetlegesen előforduló képi hibákért, elírásokért felelősséget nem vállalunk.",
  ],
  copyright: "© 2010-2026., Daubner Cukrászda Kft.",
};

// /karacsony oldal
export const holidayOrdering = {
  title: "Ünnepi rendelés felvétel",
  intro: [
    "Tájékoztatjuk Kedves Vendégeinket, hogy 2026. november 27-től egyes termékeink megszűnnek, így ezekre rendelést sem tudunk felvenni. Ezeket a termékeket ezt követően kizárólag szabad kapacitásunk függvényében tudjuk elkészíteni. Kérjük aktuális kínálatunkról tájékozódjanak üzletünkben.",
    "A felsoroltakon kívül kínálatunk többi termékét is igyekszünk elkészíteni, amennyire kapacitásunk engedi.",
  ],
  importantTitle: "Fontos tudnivalók a rendelésekkel kapcsolatban",
  important: [
    "Sós és édes sütödei termékek, szaloncukrok rendelése:",
    "0,5 kg-os és 1 kg-os stb... kiszerelésben rendelhetők.",
    "Kérjük, rendeléskor pontosan adják meg a kívánt mennyiséget! Darabra sajnos nem áll módunkban rögzíteni.",
  ],
  pickupTable: {
    title: "Ünnepi rendelések átvételi időpontjai",
    columns: ["Torták", "Sós / Édes sütödei termékek", "Tekercsek, Szaloncukrok"],
    rows: [
      { date: "November 27. - December 23. között", cells: ["10:00 – 18:00\nszerdánként 12:00 – 18:00", "9:00 – 18:00", "9:00-18:00"] },
      { date: "December 24.", cells: ["9:00 – 12:00\nMadártej, málnás madártej, mousse torták 10 órától lesznek elérhetők", "9:00 – 12:00", "-"] },
      { date: "December 27.", cells: ["12:00 – 15:00", "10:00 – 15:00", "-"] },
      { date: "December 30.", cells: ["12:00 – 18:00", "10:00 –18:00", "-"] },
      { date: "December 31.", cells: ["10:00 – 15:00", "9:00 – 15:00", "-"] },
      { date: "Január 2.", cells: ["12:00 – 18:00", "10:00 – 18:00", "-"] },
      { date: "Január 3.", cells: ["10:00 – 15:00", "9:00 – 15:00", "-"] },
    ],
  },
  plusTitle: "Plusz információk:",
  plus: [
    { label: "December 23.", text: "szerdán, 10 órától vehetőek át a tortarendelések. Ezen a napon elsősorban a csokoládés torták átvételét ajánljuk (hosszabb eltarthatóság miatt) így a rendelésátvételi időben, kényelmesebben tudják átvenni megrendelésiket." },
    { label: "December 24.", text: "A tejszínhabos, gyümölcsös, mousse- és madártej torták átvételét erre a napra javasoljuk, mivel ezek rövidebb ideig eltarthatók." },
    { label: "December 31.", text: "Az előleg nélkül leadott rendeléseket 12 óráig tudjuk kiadni. Kérjük, ennek figyelembevételével tervezzék az átvételt." },
    { label: null, text: "Amennyiben előlegfizetés nem történt, vasárnaponként a rendelésátvétel 15:00 óráig lehetséges." },
    { label: null, text: "A málnás madártej torták december 24. kivételével mindig 11 órától átvehetők." },
  ],
  outro: [
    "Kérjük, vegyék figyelembe, hogy december 24-én a rendelések átvételére rövidebb idő áll rendelkezésükre.",
    "Ünnepi nyitvatartásunkat az alábbi linken tudja megtekinteni: [Elérhetőségek](/elerhetosegek#unnepi-nyitvatartas)",
    "Megértésüket köszönjük!",
    "A változtatás jogát fenntartjuk.",
  ],
};

// Az „Ünnepi rendelési információk” plakát átirata
export const holidayPoster = {
  title: "Ünnepi rendelési információk",
  christmas: {
    title: "Karácsony",
    subtitle: "Torták, tekercsek, pogácsák és szaloncukor rendelések",
    rows: [
      { when: "December 20-ig", text: "Telefonon vagy e-mailben leadott rendelések esetén a tekercs és a szaloncukor előleg fizetése nélkül is megrendelhető. Az így leadott rendelések átvételére legkésőbb december 20-ig van lehetőség üzletünkben." },
      { when: "December 21–22.", text: "Ezeken a napokon a tekercsre és a szaloncukorra is felveszünk még rendelést, azonban a megrendelés összegét személyesen kell kifizetnie." },
      { when: "December 23-i átvétel", text: "Erre a napra kizárólag személyesen, előleg kifizetésével tudunk tekercs rendelést felvenni, és csak abban az esetben, ha a tekercs mellé tortát és sós süteményt is rendelnek." },
      { when: "December 24–re", text: "Tekercs- és szaloncukor rendeléseket már nem tudunk felvenni. Erre a napra kizárólag torta- és pogácsarendelést tudunk fogadni. A rendeléshez személyesen, minimum 80% előleg befizetése szükséges." },
    ],
  },
  newYear: {
    title: "Szilveszter",
    subtitle: "Telefonon, e-mailben, vagy személyesen rendelhető az alábbi időpontokra:",
    rows: [
      { when: "December 27., vasárnap", time: "12:00–15:00" },
      { when: "December 30., szerda", time: "12:00–18:00" },
      { when: "December 31., csütörtök", time: "9:00–15:00", note: "Az előleg nélkül leadott rendeléseket ezen a napon kizárólag 12:00 óráig tudjuk fenntartani." },
      { when: "2027. január 2., szombat", time: "12:00–18:00" },
      { when: "2027. január 3., vasárnap", time: "9:00–15:00" },
    ],
    note: "A megadott időpontokra tekercsre előrendelést sajnos nem tudunk felvenni, azonban az adott időszakban is készülni fog, így személyesen lesz lehetőség vásárlásra.",
  },
  facts: [
    "Előre utalással tudjuk rögzíteni az 50.000 Ft feletti rendeléseket.",
    "A megrendelt termékek átvételére kizárólag azon a napon van lehetőség, amelyre a rendelést leadták!",
  ],
  slot: {
    title: "Átvételi idősáv",
    text: "A gördülékenyebb kiszolgálás érdekében kérjük, rendeléskor jelöljenek meg egy átvételi idősávot:",
    slots: ["9:00–12:00", "12:00–15:00", "15:00–18:00"],
  },
  thanks: "Megértésüket és türelmüket köszönjük!",
};

// A „Rendelhető torták és sütemények” plakát átirata
export const holidayOrderable = {
  title: "Rendelhető torták és sütemények",
  subtitle: "Az alábbi torták rendelhetők az ünnepi időszakban:",
  groups: [
    {
      title: "Torták",
      items: [
        ["Áfonyás rigó torta", "8 és 16 szeletes"],
        ["Brazil dió torta", "8 és 14 szeletes"],
        ["Csokoládétorta", "8 és 16 szeletes"],
        ["Nosztalgia torta", "8 és 16 szeletes"],
        ["E-80 torta", "8 és 16 szeletes"],
        ["Eperkrém torta", "8 és 16 szeletes"],
        ["Eszty torta", "8 és 16 szeletes"],
        ["Madártej torta", "8 és 12 szeletes"],
        ["Málnás madártej torta", "8 és 12 szeletes"],
        ["Málnás csoki mousse torta", "8 és 14 szeletes"],
        ["Málnás túrótorta", "8 és 14 szeletes"],
        ["Málnás rizs tégla", "24 szeletes"],
        ["Mandulás mokka torta", "10 szeletes"],
        ["Narancsos trüffel torta", "8 és 16 szeletes"],
        ["Oroszkrém torta", "8 és 16 szeletes"],
        ["Puncs torta", "8 szeletes"],
        ["Pisztáciás csoki mousse torta", "8 és 14 szeletes"],
        ["Sacher torta", "8 és 14 szeletes"],
        ["Szedres sarlott torta", "8 és 16 szeletes"],
        ["Tiramisu tégla", "24 szeletes"],
        ["Triplacsokoládé torta", "8 és 16 szeletes"],
      ],
    },
    {
      title: "Sós sütemények",
      items: [
        ["Sajtos pogácsa", "50 dkg"],
        ["Kis gouda sajtos pogácsa", "50 dkg"],
        ["Juhtúrós pogácsa", "50 dkg"],
        ["Tepertős korong", "50 dkg"],
        ["Házmester stangli", "50 dkg"],
        ["Burgonyás pogácsa", "50 dkg"],
        ["Szilvás papucs", "50 dkg"],
      ],
    },
    {
      title: "Édes sütödei termékek",
      items: [
        ["Moszkauer dobozban", "50 dkg"],
        ["Kókuszcsók dobozban", "50 dkg"],
        ["Diós puszedli", "50 dkg"],
        ["Mandulás puszedli", "50 dkg"],
        ["Vaníliás néró", "35 dkg"],
      ],
    },
  ],
  parfe: {
    title: "Parfétorták",
    text: "Az ünnepi időszakban is készítünk parfétortákat és tálkás parfét. Ezekre előrendelést nem tudunk felvenni; kérjük tekintsék meg üzletünk napi kínálatát.",
  },
  custom:
    "Egyedi torták - dísztorták, marcipánbevonatos torták, illetve extra méretű (20-30-40 szeletes) torták - ebben az időszakban nem rendelhetők!",
};

// /content/kiegeszitok
export const extras = [
  {
    title: "Torta díszek",
    items: [
      ["Marcipán \"Boldog születésnapot\" kis tábla", "400 Ft"],
      ["Marcipán \"Boldog születésnapot\" nagy tábla", "500 Ft"],
      ["Marcipán \"Boldog névnapot\" nagy tábla", "500 Ft"],
      ["Szálas gyertya", "30 Ft"],
      ["Számos gyertya", "60 Ft"],
      ["Marcipán figura zacskós", "1350 Ft"],
      ["Marcipán figura dobozos", "2150 Ft"],
      ["Marcipán figura autó", "2150 Ft"],
      ["Marcipán figura motor, tank, traktor", "2900 Ft"],
      ["Marcipán repülő, labda", "1300 Ft"],
      ["Marcipán nászpár kicsi", "2900 Ft"],
      ["Marcipán nászpár nagy", "4000 Ft"],
      ["Marcipán rózsa kicsi", "900 Ft"],
    ],
    note: "Felhívjuk kedves Vendégeink figyelmét, hogy a marcipánból készült termékeink díszek, amelyek fogyaszthatóak, de élvezeti értékük nincsen!",
  },
  {
    title: "Kávék",
    lead: "Bármelyik kávénk kérhető koffeinmentes változatban is.",
    items: [
      ["Espresso", "550 Ft"],
      ["Espresso tejszínhabbal", "800 Ft"],
      ["Hosszú kávé", "550 Ft"],
      ["Cappuccino", "650 Ft"],
      ["Cappuccino tejszínhabbal", "900 Ft"],
      ["Latte macchiato", "750 Ft"],
      ["Tejes kávé", "700 Ft"],
    ],
  },
  {
    title: "Italok",
    items: [
      ["Ásványvíz Szentkirályi 0,5 l-es (szénsavas vagy mentes)", "350 Ft"],
      ["Ásványvíz Theodora 0,5 l-es (szénsavas vagy mentes)", "350 Ft"],
      ["Tea", "550 Ft"],
    ],
  },
  {
    title: "Kiegészítők",
    items: [
      ["Kis szatyor", "40 Ft"],
      ["Nagy szatyor", "50 Ft"],
    ],
  },
] as { title: string; lead?: string; note?: string; items: [string, string][] }[];

// Navigáció – a régi menüszerkezet alapján
export const nav = [
  {
    label: "Torták",
    children: [
      { label: "8-16 szeletes torták", href: "/kinalat/tortak" },
      { label: "Szeletek", href: "/kinalat/szeletek" },
      { label: "Kiegészítők", href: "/kinalat/kiegeszitok" },
    ],
  },
  {
    label: "Parfék",
    children: [
      { label: "Parfétorták", href: "/kinalat/parfetortak" },
      { label: "Tálkás parfék", href: "/kinalat/talkas-parfek" },
    ],
  },
  { label: "Sós sütödei termékek", href: "/kinalat/sos-sutodei-termekek" },
  { label: "Édes sütödei termékek", href: "/kinalat/edes-sutodei-termekek" },
  { label: "Díszdobozos édességek", href: "/kinalat/diszdobozos-edessegek" },
  {
    label: "Ünnepi rendelés",
    children: [
      { label: "Tekercsek", href: "/tekercsek" },
      { label: "Szaloncukrok", href: "/szaloncukrok" },
      { label: "Ünnepi rendelés felvétel", href: "/unnepi-rendeles" },
    ],
  },
  {
    label: "Kapcsolat",
    children: [{ label: "Elérhetőségek, nyitvatartás, rendelés átvételi lehetőségek", href: "/elerhetosegek" }],
  },
] as { label: string; href?: string; children?: { label: string; href: string }[] }[];

// A „2025 Éves energetikai szakreferensi riport” képének átirata
export const energyReport = {
  year: "2025",
  title: "Éves energetikai szakreferensi riport",
  company: {
    name: "Daubner Cukrászda Kft.",
    lines: ["Székhely: 1025 Budapest, Szépvölgyi út 50.", "Adószám: 11919957-2-41"],
  },
  consumption: [
    { label: "Villamos energia", value: "1 GWh - 3 GWh" },
    { label: "Földgáz", value: "0 - 100 000 m³" },
    { label: "Távhő", value: "0 - 3 400 GJ" },
  ],
  byArea: {
    title: "Energia részterületenként",
    parts: [
      { label: "Tevékenység", value: 54 },
      { label: "Épület", value: 30 },
      { label: "Szállítás", value: 16 },
    ],
  },
  balance: {
    title: "Energiamérleg",
    parts: [
      { label: "Benzin", value: 4 },
      { label: "Gázolaj", value: 12 },
      { label: "Földgáz", value: 18 },
      { label: "Villamos energia", value: 66 },
    ],
  },
  co2: { title: "Felhasznált energia CO₂ kibocsátása", value: "427 tonna" },
  oak: {
    title: "Tölgyfa-egyenérték",
    value: "427 élőfa",
    text: "A tölgyfa-egyenérték megmutatja, hogy a 2025. év energia felhasználásának szén-dioxid kibocsátását hány egészséges tölgyfa képes semlegesíteni 50 év alatt.",
  },
  awareness: {
    title: "Munkavállalók szemléletformálása",
    passive: { label: "Passzív elérés:", value: "100%" },
    active: { label: "Aktív elérés:", value: "0 fő" },
    intro: "Szemléletformálás kapcsán munkatársaink az alábbi témákban kaptak tájékoztatást",
    topics: [
      {
        title: "Vállalati energiahatékonysági tanácsok",
        text: "almérés, elektromos autó, fordulatszám szabályzós csavarkompresszor, újrafelhasználható szigetelő paplanok, geotermikus fűtési rendszerek, tüzelőberendezések, hőhasznosító rendszer kompresszorokhoz, villamos motorok, napelemes rendszer, hőforrás felhasználása, energiatárolás, öntisztuló és vírusölő légcsatorna",
      },
      {
        title: "Lakossági energiahatékonysági tanácsok",
        text: "környezettudatos tippek home office idejére, okosotthon, e-mobilitás, szelektív hulladékgyűjtés, komposztálás, vízfelhasználás, uvc fény alkalmazása, termeszd otthon, energiamonitoring, otthoni energiatárolás, akkumulátor regenerálás, napelemes rendszerek, jogszabályi változások, jeles dátumok",
      },
    ],
  },
  investments: { title: "Megvalósult beruházások", text: "Ebben az évben nem volt energiamegtakarítást eredményező fejlesztés" },
};
