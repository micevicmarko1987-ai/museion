
const exhibitions = [
  {
    title: "Poštanske marke Malte",
    date: "4. decembar 2026. – druga polovina januara 2027.",
    status: "U TOKU",
    image: "/images/postanske-marke-malte/istorijska-zbirka.webp",
    href: "/Izlozbe/postanske-marke-malte",
    description: "Iz zbirke Dušana Juvanina",
    available: true,
  },
  {
    title: "Naredna izložba",
    date: "Datum će biti naknadno objavljen",
    status: "U PRIPREMI",
    image: "",
    href: "#",
    available: false,
  },
  {
    title: "Naredna izložba",
    date: "Datum će biti naknadno objavljen",
    status: "U PRIPREMI",
    image: "",
    href: "#",
    available: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101e28] text-white">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-6 px-6 py-5">

          <a href="#" className="flex items-center gap-4">
            <div className="text-4xl text-[#d5ad69]">♜</div>
            <div>
              <h1 className="font-serif text-3xl tracking-[0.16em]">
                MUSEION
              </h1>
              <p className="text-[10px] tracking-[0.3em] text-[#d5ad69]">
                DIGITALNE IZLOŽBE
              </p>
              <p className="mt-1 text-[9px] tracking-[0.18em] text-gray-400">
                NARODNI MUZEJ ZRENJANIN
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-sm lg:flex">
            <a href="#" className="border-b border-[#d5ad69] pb-2">
              Početna
            </a>
            <a href="#izlozbe" className="text-gray-300 hover:text-white">
              Izložbe
            </a>
            <a href="#arhiva" className="text-gray-300 hover:text-white">
              Arhiva
            </a>
            <a href="#onama" className="text-gray-300 hover:text-white">
              O muzeju
            </a>
            <a href="#kontakt" className="text-gray-300 hover:text-white">
              Kontakt
            </a>
          </nav>

          <button className="rounded-lg border border-[#b99356] px-5 py-3 text-sm text-white">
            🇷🇸 SRP⌄
          </button>

        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[570px] overflow-hidden bg-[#101e28] text-white">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(9,20,28,0.98) 0%, rgba(9,20,28,0.85) 35%, rgba(9,20,28,0.15) 100%), url('/images/postanske-marke-malte/istorijska-zbirka.webp')",
          }}
        />

        <div className="relative mx-auto flex min-h-[570px] max-w-[1450px] items-center px-6 py-20">

          <div className="max-w-[570px]">

            <span className="inline-block border border-[#c49a54] px-4 py-2 text-xs font-semibold tracking-widest text-[#e4bd79]">
              AKTUELNA IZLOŽBA
            </span>

            <h2 className="mt-7 font-serif text-6xl leading-[1.05] md:text-8xl">
              Poštanske
              <br />
              marke Malte
            </h2>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-200">
              Iz zbirke Dušana Juvanina. Otkrijte istoriju Malte kroz
              jedinstvenu filatelističku kolekciju.
            </p>

            <p className="mt-6 text-sm text-[#e2c18b]">
              ◷ &nbsp; 4. decembar 2026. – januar 2027.
            </p>

            <a
              href="/Izlozbe/postanske-marke-malte"
              className="mt-9 inline-flex items-center gap-5 rounded-md bg-[#c69b56] px-9 py-4 text-sm font-bold tracking-widest text-[#172b38] transition hover:bg-[#e2bd7e]"
            >
              ISTRAŽI IZLOŽBU <span className="text-xl">→</span>
            </a>

          </div>

        </div>
      </section>

      {/* KATEGORIJE */}
      <section id="izlozbe" className="mx-auto max-w-[1350px] px-6 pt-10">

        <div className="grid grid-cols-1 border-b border-[#ded5c7] md:grid-cols-3">

          <a href="#aktuelne" className="border-b-2 border-[#b58b4d] py-6 text-center font-serif text-2xl">
            ▣ &nbsp; Aktuelne izložbe
          </a>

          <a href="#nadolazece" className="py-6 text-center font-serif text-2xl text-gray-500">
            ▦ &nbsp; Nadolazeće izložbe
          </a>

          <a href="#arhiva" className="py-6 text-center font-serif text-2xl text-gray-500">
            ▤ &nbsp; Arhiva izložbi
          </a>

        </div>
      </section>

      {/* GALERIJA */}
      <section id="aktuelne" className="mx-auto max-w-[1450px] px-6 py-10">

        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">
              OTKRIJTE KULTURNO NASLEĐE
            </p>
            <h2 className="mt-3 font-serif text-4xl">
              Izložbe u fokusu
            </h2>
          </div>

          <a href="#arhiva" className="hidden text-sm text-[#947344] md:block">
            Sve izložbe →
          </a>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {exhibitions.map((exhibition) => (

            <article
              key={exhibition.title + exhibition.status}
              className={`group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                exhibition.available ? "" : "opacity-90"
              }`}
            >

              <div className="relative flex h-[245px] items-center justify-center overflow-hidden bg-[#ded5c7]">

                {exhibition.available ? (
                  <img
                    src={exhibition.image}
                    alt={exhibition.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#172b38] text-center">
                    <span className="text-5xl text-[#d5ad69]">✧</span>
                    <p className="mt-5 text-sm font-semibold tracking-[0.3em] text-[#d5ad69]">
                      MUSEION
                    </p>
                    <p className="mt-3 text-xs tracking-[0.2em] text-gray-400">
                      NOVA PRIČA USKORO
                    </p>
                  </div>
                )}

                <span className="absolute left-5 top-5 rounded bg-[#e8c27e] px-4 py-2 text-xs font-bold text-[#263746]">
                  {exhibition.status}
                </span>

              </div>

              <div className="p-6">

                <h3 className="font-serif text-2xl">
                  {exhibition.title}
                </h3>

                {exhibition.description && (
                  <p className="mt-2 text-sm text-[#947344]">
                    {exhibition.description}
                  </p>
                )}

                <p className="mt-4 text-sm text-gray-500">
                  ◷ &nbsp; {exhibition.date}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#eee8df] pt-5">

                  <span className="text-xs tracking-widest text-[#a17a43]">
                    {exhibition.available ? "DIGITALNA IZLOŽBA" : "U PRIPREMI"}
                  </span>

                  {exhibition.available ? (
                    <a
                      href={exhibition.href}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3c2] text-xl transition hover:bg-[#172b38] hover:text-white"
                      aria-label={`Pogledaj izložbu ${exhibition.title}`}
                    >
                      →
                    </a>
                  ) : (
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3c2] text-gray-400"
                      aria-label="Izložba je u pripremi"
                    >
                      ···
                    </span>
                  )}

                </div>

              </div>

            </article>

          ))}

        </div>
      </section>

      {/* DONJI DEO */}
      <section id="onama" className="mt-16 bg-[#172b38] px-6 py-16 text-center text-white">

        <p className="text-xs tracking-[0.3em] text-[#d5ad69]">
          MUSEION DIGITAL EXHIBITIONS
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          Muzejske priče koje prevazilaze zidove.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
          Istražite aktuelne izložbe, otkrijte kulturno nasleđe
          i doživite muzejske priče iz bilo kog mesta.
        </p>

      </section>

      <footer id="kontakt" className="bg-[#101e28] px-6 py-10 text-center text-white">

        <h2 className="font-serif text-2xl tracking-[0.2em]">
          MUSEION
        </h2>

        <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">
          NARODNI MUZEJ ZRENJANIN
        </p>

        <p className="mt-6 text-xs text-gray-500">
          Digitalne izložbe · Sva prava zadržana
        </p>

      </footer>

    </main>
  );
}
