
"use client";

import { useLanguage } from "./context/LanguageContext";

const exhibitions = [
  {
    title: "Poštanske marke Malte",
    titleEn: "Postage stamps of Malta",
    date: "4. decembar 2026. – druga polovina januara 2027.",
    dateEn: "December 4, 2026 – second half of January 2027",
    status: "U TOKU",
    statusEn: "CURRENT",
    image: "/images/postanske-marke-malte/istorijska-zbirka.webp",
    href: "/Izlozbe/postanske-marke-malte",
    description: "Iz zbirke Dušana Juvanina",
    descriptionEn: "From the collection of Dušan Juvanin",
    available: true,
  },
  {
    title: "Nota – priča o mirisu",
    titleEn: "Nota – a story of scent",
    date: "22. oktobar 2026. – 15. januar 2027.",
    dateEn: "October 22, 2026 – January 15, 2027",
    status: "U TOKU",
    statusEn: "CURRENT",
    image: "/nota/parfemi.webp",
    href: "/Nota-prica-o-mirisu",
    description: "Autori: Jelena Manojlović, Zoran Lević i Ivan Stanić",
    descriptionEn: "Authors: Jelena Manojlović, Zoran Lević and Ivan Stanić",
    available: true,
  },
  {
    title: "Naredna izložba",
    titleEn: "Upcoming exhibition",
    date: "Datum će biti naknadno objavljen",
    dateEn: "Date to be announced",
    status: "U PRIPREMI",
    statusEn: "IN PREPARATION",
    image: "",
    href: "#",
    available: false,
  },
];

export default function Home() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">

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
              {isEnglish ? "CURRENT EXHIBITION" : "AKTUELNA IZLOŽBA"}
            </span>

            <h2 className="mt-7 font-serif text-6xl leading-[1.05] md:text-8xl">
              {isEnglish ? (
                <>
                  Postage
                  <br />
                  stamps of Malta
                </>
              ) : (
                <>
                  Poštanske
                  <br />
                  marke Malte
                </>
              )}
            </h2>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-200">
              {isEnglish
                ? "From the collection of Dušan Juvanin. Discover the history of Malta through a unique philatelic collection."
                : "Iz zbirke Dušana Juvanina. Otkrijte istoriju Malte kroz jedinstvenu filatelističku kolekciju."}
            </p>

            <p className="mt-6 text-sm text-[#e2c18b]">
              ◷ &nbsp;
              {isEnglish
                ? "December 4, 2026 – January 2027"
                : "4. decembar 2026. – januar 2027."}
            </p>

            <a
              href="/Izlozbe/postanske-marke-malte"
              className="mt-9 inline-flex items-center gap-5 rounded-md bg-[#c69b56] px-9 py-4 text-sm font-bold tracking-widest text-[#172b38] transition hover:bg-[#e2bd7e]"
            >
              {isEnglish ? "EXPLORE EXHIBITION" : "ISTRAŽI IZLOŽBU"}
              <span className="text-xl">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* KATEGORIJE */}
      <section id="izlozbe" className="mx-auto max-w-[1350px] px-6 pt-10">
        <div className="grid grid-cols-1 border-b border-[#ded5c7] md:grid-cols-2">
          <a
            href="#aktuelne"
            className="border-b-2 border-[#b58b4d] py-6 text-center font-serif text-2xl"
          >
            ▣ &nbsp; {isEnglish ? "Digital exhibitions" : "Digitalne izložbe"}
          </a>

          <a
            href="/Predmeti"
            className="py-6 text-center font-serif text-2xl text-gray-500 hover:text-[#947344]"
          >
            ▦ &nbsp; {isEnglish ? "Museum collections" : "Predmeti iz depoa"}
          </a>
        </div>
      </section>

      {/* GALERIJA */}
      <section id="aktuelne" className="mx-auto max-w-[1450px] px-6 py-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#a77c3e]">
              {isEnglish
                ? "DISCOVER CULTURAL HERITAGE"
                : "OTKRIJTE KULTURNO NASLEĐE"}
            </p>

            <h2 className="mt-3 font-serif text-4xl">
              {isEnglish ? "Featured exhibitions" : "Izložbe u fokusu"}
            </h2>
          </div>

          <a href="#arhiva" className="hidden text-sm text-[#947344] md:block">
            {isEnglish ? "All exhibitions" : "Sve izložbe"} →
          </a>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {exhibitions.map((exhibition, index) => (
            <article
              key={`${exhibition.title}-${index}`}
              className={`group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                exhibition.available ? "" : "opacity-90"
              }`}
            >
              <div className="relative flex h-[245px] items-center justify-center overflow-hidden bg-[#ded5c7]">
                {exhibition.available ? (
                  <img
                    src={exhibition.image}
                    alt={isEnglish ? exhibition.titleEn : exhibition.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#172b38] text-center">
                    <span className="text-5xl text-[#d5ad69]">✧</span>
                    <p className="mt-5 text-sm font-semibold tracking-[0.3em] text-[#d5ad69]">
                      MUSEION
                    </p>
                    <p className="mt-3 text-xs tracking-[0.2em] text-gray-400">
                      {isEnglish
                        ? "NEW STORY COMING SOON"
                        : "NOVA PRIČA USKORO"}
                    </p>
                  </div>
                )}

                <span className="absolute left-5 top-5 rounded bg-[#e8c27e] px-4 py-2 text-xs font-bold text-[#263746]">
                  {isEnglish ? exhibition.statusEn : exhibition.status}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl">
                  {isEnglish ? exhibition.titleEn : exhibition.title}
                </h3>

                {exhibition.description && (
                  <p className="mt-2 text-sm text-[#947344]">
                    {isEnglish
                      ? exhibition.descriptionEn
                      : exhibition.description}
                  </p>
                )}

                <p className="mt-4 text-sm text-gray-500">
                  ◷ &nbsp; {isEnglish ? exhibition.dateEn : exhibition.date}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#eee8df] pt-5">
                  <span className="text-xs tracking-widest text-[#a17a43]">
                    {exhibition.available
                      ? isEnglish
                        ? "DIGITAL EXHIBITION"
                        : "DIGITALNA IZLOŽBA"
                      : isEnglish
                        ? "IN PREPARATION"
                        : "U PRIPREMI"}
                  </span>

                  {exhibition.available ? (
                    <a
                      href={exhibition.href}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3c2] text-xl transition hover:bg-[#172b38] hover:text-white"
                      aria-label={
                        isEnglish
                          ? `View exhibition ${exhibition.titleEn}`
                          : `Pogledaj izložbu ${exhibition.title}`
                      }
                    >
                      →
                    </a>
                  ) : (
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3c2] text-gray-400"
                      aria-label={
                        isEnglish
                          ? "Exhibition in preparation"
                          : "Izložba je u pripremi"
                      }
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
      <section
        id="onama"
        className="mt-16 bg-[#172b38] px-6 py-16 text-center text-white"
      >
        <p className="text-xs tracking-[0.3em] text-[#d5ad69]">
          MUSEION DIGITAL EXHIBITIONS
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          {isEnglish
            ? "Museum stories that go beyond walls."
            : "Muzejske priče koje prevazilaze zidove."}
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
          {isEnglish
            ? "Explore current exhibitions, discover cultural heritage and experience museum stories from anywhere."
            : "Istražite aktuelne izložbe, otkrijte kulturno nasleđe i doživite muzejske priče iz bilo kog mesta."}
        </p>
      </section>

      {/* KONTAKT I FOOTER */}
      <footer id="kontakt" className="bg-[#101e28] px-6 py-14 text-white">
        <div className="mx-auto max-w-[1250px]">
          <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-3">
            {/* MUSEION */}
            <div>
              <h2 className="font-serif text-3xl tracking-[0.2em] text-white">
                MUSEION
              </h2>

              <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">
                NARODNI MUZEJ ZRENJANIN
              </p>

              <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
                {isEnglish
                  ? "Digital exhibitions, museum collections and cultural heritage presented in one place."
                  : "Digitalne izložbe, muzejske zbirke i kulturno nasleđe predstavljeni na jednom mestu."}
              </p>
            </div>

            {/* KONTAKT */}
            <div>
              <h3 className="mb-6 font-serif text-2xl text-[#d5ad69]">
                {isEnglish ? "Contact" : "Kontakt"}
              </h3>

              <div className="space-y-5 text-sm text-gray-300">
                <a
                  href="https://maps.app.goo.gl/X8ERwccfBjHC5QqM6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 transition hover:text-[#d5ad69]"
                >
                  <span className="text-lg text-[#d5ad69]">⌖</span>
                  <span>
                    Subotićeva 1,
                    <br />
                    23000 Zrenjanin, Serbia
                    <span className="mt-1 block text-xs text-[#c5a36b]">
                      {isEnglish
                        ? "View location on map →"
                        : "Prikaži lokaciju na mapi →"}
                    </span>
                  </span>
                </a>

                <a
                  href="tel:+38123561841"
                  className="flex items-center gap-4 transition hover:text-[#d5ad69]"
                >
                  <span className="text-lg text-[#d5ad69]">☎</span>
                  023 / 561-841
                </a>

                <a
                  href="mailto:kontakt@muzejzrenjanin.org.rs"
                  className="flex items-center gap-4 transition hover:text-[#d5ad69]"
                >
                  <span className="text-lg text-[#d5ad69]">✉</span>
                  kontakt@muzejzrenjanin.org.rs
                </a>
              </div>
            </div>

            {/* DRUŠTVENE MREŽE */}
            <div>
              <h3 className="mb-6 font-serif text-2xl text-[#d5ad69]">
                {isEnglish ? "Follow us" : "Pratite nas"}
              </h3>

              <p className="mb-5 text-sm leading-7 text-gray-400">
                {isEnglish
                  ? "Stay up to date with the museum's exhibitions, events and activities."
                  : "Budite u toku sa izložbama, događajima i aktivnostima muzeja."}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/muzej.zrenjanin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-4 py-3 text-sm transition hover:border-[#d5ad69] hover:bg-[#d5ad69] hover:text-[#172b38]"
                >
                  Facebook
                </a>

                <a
                  href="https://twitter.com/muzej_zrenjanin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-4 py-3 text-sm transition hover:border-[#d5ad69] hover:bg-[#d5ad69] hover:text-[#172b38]"
                >
                  X / Twitter
                </a>

                <a
                  href="https://www.youtube.com/channel/UC9IgXL_RjmKPW0RbP1d4OWg/videos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-4 py-3 text-sm transition hover:border-[#d5ad69] hover:bg-[#d5ad69] hover:text-[#172b38]"
                >
                  YouTube
                </a>

                <a
                  href="https://www.instagram.com/narodni.muzej.zrenjanin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-4 py-3 text-sm transition hover:border-[#d5ad69] hover:bg-[#d5ad69] hover:text-[#172b38]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* DONJA TRAKA */}
          <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center md:flex-row md:text-left">
            <p className="text-xs text-gray-500">
              © 2026 MUSEION ·{" "}
              {isEnglish ? "All rights reserved" : "Sva prava zadržana"}
            </p>

            <p className="text-xs tracking-widest text-[#c5a36b]">
              {isEnglish
                ? "DIGITAL EXHIBITIONS · NATIONAL MUSEUM ZRENJANIN"
                : "DIGITALNE IZLOŽBE · NARODNI MUZEJ ZRENJANIN"}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
