
"use client";

import { useLanguage } from "../context/LanguageContext";
import { izdanja } from "../../data/izdanja";

export default function DigitalnaIzdanjaPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101e28] px-6 py-24 text-center text-white md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full border border-[#d5ad69]" />
          <div className="absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full border border-[#d5ad69]" />
        </div>

        <div className="relative">
          <p className="text-xs uppercase tracking-[0.4em] text-[#d5ad69]">
            MUSEION · Narodni muzej Zrenjanin
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            {isEnglish ? "Digital library" : "Digitalna biblioteka"}
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            {isEnglish
              ? "Explore museum publications, catalogues and editions that preserve our cultural heritage."
              : "Istražite muzejske publikacije, kataloge i izdanja koja čuvaju naše kulturno nasleđe."}
          </p>

          <div className="mx-auto mt-9 h-px w-20 bg-[#d5ad69]" />

          <p className="mt-5 text-xs uppercase tracking-[0.25em] text-white/50">
            {isEnglish
              ? "Publications of the National Museum of Zrenjanin"
              : "Publikacije Narodnog muzeja Zrenjanin"}
          </p>
        </div>
      </section>

      {/* LIBRARY */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-[#d8cdbb] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
              {isEnglish ? "Museum collection" : "Muzejska zbirka"}
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-4xl">
              {isEnglish
                ? "Publications and catalogues"
                : "Katalozi i publikacije"}
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-[#64717a]">
              {isEnglish
                ? "Discover publications dedicated to the history, art and cultural heritage of our region."
                : "Upoznajte publikacije posvećene istoriji, umetnosti i kulturnom nasleđu našeg podneblja."}
            </p>
          </div>

          <p className="text-sm text-[#8b7960]">
            {izdanja.length} {isEnglish ? "publications" : "izdanja"}
          </p>
        </div>

        {/* CATALOGUE GRID */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {izdanja.map((izdanje) => (
            <article
              key={izdanje.id}
              className="group overflow-hidden rounded-xl border border-[#ded4c5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* COVER */}
              <a
                href={izdanje.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-[#4f607d] p-6 md:p-8"
                aria-label={
                  isEnglish
                    ? `Open ${izdanje.naslov}`
                    : `Otvori katalog ${izdanje.naslov}`
                }
              >
                <div className="mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden bg-white shadow-2xl transition duration-500 group-hover:scale-[1.02]">
                  {izdanje.id === "na-raskrscu" ? (
                    <img
                      src="/izdanja/na-raskrscu-naslovna.jpg"
                      alt={izdanje.naslov}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <iframe
                      src={`${izdanje.pdf}#page=3&toolbar=0&navpanes=0&scrollbar=0`}
                      title={izdanje.naslov}
                      className="pointer-events-none h-full w-full"
                      loading="lazy"
                    />
                  )}
                </div>
              </a>

              {/* INFORMATION */}
              <div className="flex flex-col p-6 md:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b18a4d]">
                  {isEnglish
                    ? "Digital catalogue · PDF"
                    : "Digitalni katalog · PDF"}
                </p>

                <h3 className="mt-4 min-h-[3.5rem] font-serif text-2xl leading-tight">
                  {izdanje.naslov}
                </h3>

                <p className="mt-4 min-h-[6rem] text-sm leading-7 text-[#64717a]">
                  {izdanje.opis}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#e8e0d4] py-4 text-xs text-[#8b7960]">
                  <span>
                    {izdanje.brojStrana}{" "}
                    {isEnglish ? "pages" : "stranica"}
                  </span>
                  <span>PDF</span>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={izdanje.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-[#101e28] px-4 py-3 text-center text-xs font-semibold text-white transition hover:bg-[#263e4e]"
                  >
                    {isEnglish
                      ? "Open catalogue ↗"
                      : "Otvori katalog ↗"}
                  </a>

                  <a
                    href={izdanje.pdf}
                    download
                    className="rounded-lg border border-[#c5a46d] px-4 py-3 text-xs font-semibold text-[#172b38] transition hover:bg-[#f5f1e9]"
                  >
                    ↓ PDF
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER NOTE */}
        <div className="mt-20 border-t border-[#d8cdbb] pt-8 text-center">
          <p className="font-serif text-xl text-[#8b7960]">
            {isEnglish
              ? "Discover, explore and preserve our heritage."
              : "Otkrijte, istražujte i čuvajte naše nasleđe."}
          </p>

          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#a18b6b]">
            MUSEION · Narodni muzej Zrenjanin
          </p>
        </div>
      </section>
    </main>
  );
}
