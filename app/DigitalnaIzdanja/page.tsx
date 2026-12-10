
import Link from "next/link";

interface Izdanje {
  id: string;
  naslov: string;
  opis: string;
  pdf: string;
  brojStrana: number;
}

const izdanja: Izdanje[] = [
  {
    id: "narodni-vez",
    naslov: "Narodni vez – tradicija kao inspiracija",
    opis: "Publikacija posvećena narodnom vezu u Banatu i Vojvodini. Predstavlja tehnike izrade veza, ornamente, narodne nošnje i bogato tekstilno nasleđe.",
    pdf: "/izdanja/narodni-vez-tradicija-kao-inspiracija.pdf",
    brojStrana: 120,
  },
  {
    id: "na-raskrscu",
    naslov: "Na raskršću – Hrišćanski sakralni predmeti iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin",
    opis: "Katalog predstavlja hrišćanske sakralne predmete iz Arheološkog odeljenja i Zbirke primenjene umetnosti Narodnog muzeja Zrenjanin. Obuhvata predmete od srednjeg veka do novijeg perioda i osvetljava razvoj hrišćanske kulture, tradicije i umetnosti na prostoru Banata.",
    pdf: "/izdanja/Na-raskrscu-Hriscanski-sakralni-predmeti-iz-Arheoloskog-odeljenja-i-Zbirke-primenjene-umetnosti-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 75,
  },
  {
    id: "banat-u-velikom-ratu",
    naslov: "Banat u Velikom ratu",
    opis: "Publikacija obrađuje period Prvog svetskog rata i njegov odjek na prostoru Banata, predstavljajući istorijske okolnosti, događaje i svedočanstva vezana za Veliki rat.",
    pdf: "/izdanja/Banat-u-Velikom-ratu.pdf",
    brojStrana: 81,
  },
  {
    id: "cilimi-iz-zbirke",
    naslov: "Ćilimi iz zbirke Narodnog muzeja Zrenjanin",
    opis: "Katalog predstavlja zbirku ćilima Etnološkog odeljenja Narodnog muzeja Zrenjanin i govori o tradiciji izrade ćilima, njihovim motivima i značaju banatskog tekstilnog nasleđa.",
    pdf: "/izdanja/Cilimi-iz-zbirke-Narodnog-muzeja-Zrenjanin.pdf",
    brojStrana: 62,
  },
  {
    id: "crna-bara-prkos",
    naslov: "Crna Bara – Prkos",
    opis: "Publikacija predstavlja arheološko nalazište Prkos – Crna Bara, višeslojno praistorijsko nalazište i srednjovekovnu nekropolu, kao i arheološki materijal koji se čuva u Narodnom muzeju Zrenjanin.",
    pdf: "/izdanja/Crna-Bara-Prkos.pdf",
    brojStrana: 66,
  },
  {
    id: "katalog-stalne-postavke",
    naslov: "Katalog stalne postavke",
    opis: "Katalog prati stalnu postavku Narodnog muzeja Zrenjanin i predstavlja muzejske zbirke i predmete koji svedoče o kulturnoj i umetničkoj baštini regiona.",
    pdf: "/izdanja/Katalog-stalne-postavke.pdf",
    brojStrana: 72,
  },
  {
    id: "mlinovi-srednji-banat",
    naslov: "Mlinovi na području srednjeg Banata do 1941. godine",
    opis: "Publikacija posvećena istoriji mlinova na području srednjeg Banata do 1941. godine, njihovom značaju za lokalnu privredu i razvoju mlinarstva u ovom regionu.",
    pdf: "/izdanja/Mlinovi-na-podrucju-srednjeg-Banata-do-1941.-godine.pdf",
    brojStrana: 201,
  },
  {
    id: "moje-telo-tvoje-delo",
    naslov: "Moje telo – tvoje delo",
    opis: "Katalog izložbe posvećene umetničkom predstavljanju ljudskog tela. Kroz umetnička dela i prateće tekstove razmatra se akt kao likovni motiv u istoriji umetnosti.",
    pdf: "/izdanja/Moje-telo-tvoje-delo.pdf",
    brojStrana: 67,
  },
  {
    id: "pazi-snima-se",
    naslov: "Pazi – snima se",
    opis: "Publikacija o počecima i razvoju filma, od prvih pokretnih slika i ranih projekcija do širenja filmske kulture u Evropi.",
    pdf: "/izdanja/Pazi-snima-se.pdf",
    brojStrana: 73,
  },
  {
    id: "ptice-pevacice",
    naslov: "Ptice pevačice (Passeriformes) iz zbirke Prirodnjačkog odeljenja Narodnog muzeja Zrenjanin",
    opis: "Publikacija predstavlja ptice pevačice iz zbirke Prirodnjačkog odeljenja Narodnog muzeja Zrenjanin i donosi pregled njihovih osobina, raznovrsnosti i zastupljenosti.",
    pdf: "/izdanja/Ptice-pevacice.pdf",
    brojStrana: 54,
  },
  {
    id: "sarmatska-kultura",
    naslov: "Sarmatska kultura na tlu Banata",
    opis: "Publikacija predstavlja sarmatska plemena i arheološke nalaze sa prostora Banata, osvetljavajući njihovo poreklo, način života i prisustvo na ovom području u antičkom periodu.",
    pdf: "/izdanja/Sarmatska-kultura-na-tlu-Banata.pdf",
    brojStrana: 38,
  },
];

export default function DigitalnaIzdanjaPage() {
  return (
    <main className="min-h-screen bg-[#101820] text-[#eee9df]">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:px-10 md:pt-28">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c5a77b]">
            Narodni muzej Zrenjanin
          </p>

          <h1 className="font-serif text-4xl font-light leading-tight md:text-6xl">
            Digitalna biblioteka
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#b8b8b1] md:text-lg">
            Katalozi, publikacije i stručna izdanja Narodnog muzeja Zrenjanin.
            Istražite muzejsko nasleđe kroz digitalnu zbirku publikacija.
          </p>

          <div className="mt-8 h-px w-24 bg-[#c5a77b]" />
        </div>

        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <h2 className="font-serif text-2xl font-light">
            Katalozi i publikacije
          </h2>

          <span className="text-sm text-[#c5a77b]">
            {izdanja.length} izdanja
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
                aria-label={`Otvori publikaciju: ${izdanje.naslov}`}
                className="block overflow-hidden bg-[#e9e4da]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <iframe
                    src={`${izdanje.pdf}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
                    title={`Naslovna strana: ${izdanje.naslov}`}
                    className="pointer-events-none h-full w-full border-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-transparent transition group-hover:bg-black/5" />
                </div>
              </a>

              <div className="flex min-h-[270px] flex-col p-6">
                <h3 className="font-serif text-xl font-medium leading-snug text-[#eee9df]">
                  {izdanje.naslov}
                </h3>

                <p className="mt-4 flex-grow text-sm leading-7 text-[#b8b8b1]">
                  {izdanje.opis}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs tracking-wide text-[#c5a77b]">
                    {izdanje.brojStrana} stranica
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
                  Otvori publikaciju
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
