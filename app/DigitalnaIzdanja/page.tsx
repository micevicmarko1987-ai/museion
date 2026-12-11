"use client";

import { useLanguage } from "../context/LanguageContext";

interface Izdanje {
  id: string;
  naslov: string;
  naslovEn: string;
  opis: string;
  opisEn: string;
  pdf: string;
  brojStrana: number;
}

const izdanja: Izdanje[] = [
  {
    id: "narodni-vez",
    naslov: "Narodni vez – tradicija kao inspiracija",
    naslovEn: "Traditional embroidery – tradition as inspiration",
    opis: "Publikacija posvećena narodnom vezu u Banatu i Vojvodini. Predstavlja tehnike izrade veza, ornamente, narodne nošnje i bogato tekstilno nasleđe.",
    opisEn: "A publication dedicated to traditional embroidery in Banat and Vojvodina. It presents embroidery techniques, ornamental motifs, traditional costumes and the region’s rich textile heritage.",
    pdf: "/izdanja/narodni-vez-tradicija-kao-inspiracija.pdf",
    brojStrana: 120,
  },
  {
    id: "na-raskrscu",
    naslov: "Na raskršću – Hrišćanski sakralni predmeti iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin",
    naslovEn: "At the crossroads – Christian sacred objects from the Archaeology Department and the Applied Arts Collection of the National Museum Zrenjanin",
    opis: "Katalog predstavlja hrišćanske sakralne predmete iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin. Obuhvata predmete od srednjeg veka do novijeg perioda i osvetljava razvoj hrišćanske kulture, tradicije i umetnosti na prostoru Banata.",
    opisEn: "This catalogue presents Christian sacred objects from the Archaeology Department and the Applied Arts Collection of the National Museum Zrenjanin. It features objects dating from the Middle Ages to more recent times, exploring the development of Christian culture, tradition and art in the Banat region.",
    pdf: "/izdanja/Na-raskrscu-Hriscanski-sakralni-predmeti-iz-Arheoloskog-odeljenja-i-Zbirke-primenjene-umetnosti-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 75,
  },
  {
    id: "banat-u-velikom-ratu",
    naslov: "Banat u Velikom ratu",
    naslovEn: "Banat during the Great War",
    opis: "Publikacija obrađuje period Prvog svetskog rata i njegov odjek na prostoru Banata, predstavljajući istorijske okolnosti, događaje i svedočanstva vezana za Veliki rat.",
    opisEn: "This publication explores the First World War and its impact on the Banat region, presenting the historical context, events and testimonies connected with the Great War.",
    pdf: "/izdanja/Banat-u-Velikom-ratu.pdf",
    brojStrana: 81,
  },
  {
    id: "cilimi-iz-zbirke",
    naslov: "Ćilimi iz zbirke Narodnog muzeja Zrenjanin",
    naslovEn: "Carpets from the collection of the National Museum Zrenjanin",
    opis: "Katalog predstavlja zbirku ćilima Etnološkog odeljenja Narodnog muzeja Zrenjanin i govori o tradiciji izrade ćilima, njihovim motivima i značaju banatskog tekstilnog nasleđa.",
    opisEn: "This catalogue presents the carpet collection of the Ethnology Department of the National Museum Zrenjanin. It explores the tradition of carpet weaving, its motifs and the significance of Banat’s textile heritage.",
    pdf: "/izdanja/Cilimi-iz-zbirke-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 62,
  },
  {
    id: "crna-bara-prkos",
    naslov: "Crna Bara – Prkos",
    naslovEn: "Crna Bara – Prkos",
    opis: "Publikacija predstavlja arheološko nalazište Prkos – Crna Bara, višeslojno praistorijsko nalazište i srednjovekovnu nekropolu, kao i arheološki materijal koji se čuva u Narodnom muzeju Zrenjanin.",
    opisEn: "This publication presents the archaeological site of Prkos – Crna Bara, a multi-layered prehistoric site and medieval necropolis, together with archaeological finds preserved at the National Museum Zrenjanin.",
    pdf: "/izdanja/Crna-Bara-Prkos.pdf",
    brojStrana: 66,
  },
  {
    id: "katalog-stalne-postavke",
    naslov: "Katalog stalne postavke",
    naslovEn: "Permanent exhibition catalogue",
    opis: "Katalog prati stalnu postavku Narodnog muzeja Zrenjanin i predstavlja muzejske zbirke i predmete koji svedoče o kulturnoj i umetničkoj baštini regiona.",
    opisEn: "This catalogue accompanies the permanent exhibition of the National Museum Zrenjanin and introduces museum collections and objects that reflect the region’s cultural and artistic heritage.",
    pdf: "/izdanja/Katalog-stalne-postavke.pdf",
    brojStrana: 72,
  },
  {
    id: "mlinovi-srednji-banat",
    naslov: "Mlinovi na području srednjeg Banata do 1941. godine",
    naslovEn: "Mills in the Central Banat region up to 1941",
    opis: "Publikacija posvećena istoriji mlinova na području srednjeg Banata do 1941. godine, njihovom značaju za lokalnu privredu i razvoju mlinarstva u ovom regionu.",
    opisEn: "This publication explores the history of mills in the Central Banat region up to 1941, their importance to the local economy and the development of milling in the area.",
    pdf: "/izdanja/Mlinovi-na-podrucju-srednjeg-Banata-do-1941.-godine.pdf",
    brojStrana: 201,
  },
  {
    id: "moje-telo-tvoje-delo",
    naslov: "Moje telo – tvoje delo",
    naslovEn: "My body – your work",
    opis: "Katalog izložbe posvećene umetničkom predstavljanju ljudskog tela. Kroz umetnička dela i prateće tekstove razmatra se akt kao likovni motiv u istoriji umetnosti.",
    opisEn: "An exhibition catalogue devoted to artistic representations of the human body. Through artworks and accompanying texts, it explores the nude as a visual motif in art history.",
    pdf: "/izdanja/Moje-telo-tvoje-delo.pdf",
    brojStrana: 67,
  },
  {
    id: "pazi-snima-se",
    naslov: "Pazi – snima se",
    naslovEn: "Quiet – filming in progress",
    opis: "Publikacija o počecima i razvoju filma, od prvih pokretnih slika i ranih projekcija do širenja filmske kulture u Evropi.",
    opisEn: "A publication about the origins and development of cinema, from the first moving images and early screenings to the spread of film culture across Europe.",
    pdf: "/izdanja/Pazi-snima-se.pdf",
    brojStrana: 73,
  },
  {
    id: "ptice-pevacice",
    naslov: "Ptice pevačice (Passeriformes) iz zbirke Prirodnjačkog odeljenja Narodnog muzeja Zrenjanin",
    naslovEn: "Songbirds (Passeriformes) from the Natural History Collection of the National Museum Zrenjanin",
    opis: "Publikacija predstavlja ptice pevačice iz zbirke Prirodnjačkog odeljenja Narodnog muzeja Zrenjanin i donosi pregled njihovih osobina, raznovrsnosti i zastupljenosti.",
    opisEn: "This publication presents songbirds from the Natural History Collection of the National Museum Zrenjanin, offering an overview of their characteristics, diversity and representation in the collection.",
    pdf: "/izdanja/Ptice-pevacice.pdf",
    brojStrana: 54,
  },
  {
    id: "sarmatska-kultura",
    naslov: "Sarmatska kultura na tlu Banata",
    naslovEn: "Sarmatian culture in the territory of Banat",
    opis: "Publikacija predstavlja sarmatska plemena i arheološke nalaze sa prostora Banata, osvetljavajući njihovo poreklo, način života i prisustvo na ovom području u antičkom periodu.",
    opisEn: "This publication presents the Sarmatian tribes and archaeological finds from the Banat region, exploring their origins, way of life and presence in the area during antiquity.",
    pdf: "/izdanja/Sarmatska-kultura-na-tlu-Banata.pdf",
    brojStrana: 38,
  },
];

export default function DigitalnaIzdanjaPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <main className="min-h-screen bg-[#101820] text-[#eee9df]">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:px-10 md:pt-28">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c5a77b]">
            {isEnglish ? "National Museum Zrenjanin" : "Narodni muzej Zrenjanin"}
          </p>
          <h1 className="font-serif text-4xl font-light leading-tight md:text-6xl">
            {isEnglish ? "Digital library" : "Digitalna biblioteka"}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#b8b8b1] md:text-lg">
            {isEnglish
              ? "Explore catalogues, publications and scholarly editions of the National Museum Zrenjanin. Discover the museum’s heritage through its digital publications."
              : "Katalozi, publikacije i stručna izdanja Narodnog muzeja Zrenjanin. Istražite muzejsko nasleđe kroz digitalnu zbirku publikacija."}
          </p>
          <div className="mt-8 h-px w-24 bg-[#c5a77b]" />
        </div>

        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <h2 className="font-serif text-2xl font-light">
            {isEnglish ? "Catalogues and publications" : "Katalozi i publikacije"}
          </h2>
          <span className="text-sm text-[#c5a77b]">
            {izdanja.length} {isEnglish ? "publications" : "izdanja"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {izdanja.map((izdanje) => (
            <article
              key={izdanje.id}
              className="group overflow-hidden border border-white/10 bg-[#17232d] transition duration-300 hover:border-[#c5a77b]/50"
            >
              <a
                href={izdanje.pdf}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${isEnglish ? "Open publication" : "Otvori publikaciju"}: ${isEnglish ? izdanje.naslovEn : izdanje.naslov}`}
                className="block overflow-hidden bg-[#e9e4da]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <iframe
                    src={`${izdanje.pdf}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
                    title={`${isEnglish ? "Cover page" : "Naslovna strana"}: ${isEnglish ? izdanje.naslovEn : izdanje.naslov}`}
                    className="pointer-events-none h-full w-full border-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-transparent transition group-hover:bg-black/5" />
                </div>
              </a>

              <div className="flex min-h-[270px] flex-col p-6">
                <h3 className="font-serif text-xl font-medium leading-snug text-[#eee9df]">
                  {isEnglish ? izdanje.naslovEn : izdanje.naslov}
                </h3>
                <p className="mt-4 flex-grow text-sm leading-7 text-[#b8b8b1]">
                  {isEnglish ? izdanje.opisEn : izdanje.opis}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs tracking-wide text-[#c5a77b]">
                    {izdanje.brojStrana} {isEnglish ? "pages" : "stranica"}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#b8b8b1]">
                    PDF
                  </span>
                </div>
                <a
                  href={izdanje.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-[#c5a77b] transition hover:text-[#eee9df]"
                >
                  {isEnglish ? "Open publication" : "Otvori publikaciju"}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
