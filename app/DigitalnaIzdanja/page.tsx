
"use client";

import { useLanguage } from "../context/LanguageContext";

export default function DigitalnaIzdanjaPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const pdfUrl =
    "/izdanja/narodni-vez-tradicija-kao-inspiracija.pdf";

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">
      <section className="bg-[#101e28] px-6 py-24 text-center text-white md:py-32">
        <p className="text-xs uppercase tracking-[0.35em] text-[#d5ad69]">
          MUSEION · Narodni muzej Zrenjanin
        </p>

        <h1 className="mt-6 font-serif text-5xl md:text-7xl">
          {isEnglish ? "Digital publications" : "Digitalna izdanja"}
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
          {isEnglish
            ? "Explore museum catalogues, publications and editions in digital format."
            : "Istražite muzejske kataloge, publikacije i izdanja u digitalnom formatu."}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
            {isEnglish ? "Museum library" : "Muzejska biblioteka"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-4xl">
            {isEnglish
              ? "Publications and catalogues"
              : "Publikacije i katalozi"}
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#64717a]">
            {isEnglish
              ? "Discover publications preserving and presenting the cultural heritage of the region."
              : "Otkrijte publikacije koje čuvaju i predstavljaju kulturno nasleđe našeg podneblja."}
          </p>
        </div>

        <article className="grid overflow-hidden rounded-2xl border border-[#d8cdbb] bg-white shadow-sm md:grid-cols-2">
          <div className="flex items-center justify-center bg-[#4f607d] p-8 md:p-12">
            <div className="w-full max-w-[360px] overflow-hidden bg-white shadow-2xl">
              <iframe
                src={`${pdfUrl}#page=3&toolbar=0&navpanes=0&scrollbar=0`}
                title={
                  isEnglish
                    ? "Folk embroidery catalogue cover"
                    : "Naslovna strana kataloga Narodni vez"
                }
                className="pointer-events-none aspect-square w-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b18a4d]">
              {isEnglish ? "Digital catalogue · PDF" : "Digitalni katalog · PDF"}
            </p>

            <h3 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
              {isEnglish
                ? "Folk embroidery – tradition as inspiration"
                : "Narodni vez – tradicija kao inspiracija"}
            </h3>

            <p className="mt-6 leading-8 text-[#64717a]">
              {isEnglish
                ? "A publication dedicated to traditional embroidery in Banat and Vojvodina, exploring embroidery techniques, ornaments, folk costumes and textile heritage."
                : "Publikacija posvećena narodnom vezu u Banatu i Vojvodini. Predstavlja tehnike izrade veza, ornamente, narodne nošnje i bogato tekstilno nasleđe."}
            </p>

            <div className="mt-8 flex flex-wrap gap-6 border-y border-[#e8e0d4] py-5 text-sm text-[#64717a]">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#a18b6b]">
                  {isEnglish ? "Publisher" : "Izdavač"}
                </p>
                <p className="mt-1 font-medium text-[#172b38]">
                  {isEnglish
                    ? "National Museum of Zrenjanin"
                    : "Narodni muzej Zrenjanin"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#a18b6b]">
                  {isEnglish ? "Length" : "Obim"}
                </p>
                <p className="mt-1 font-medium text-[#172b38]">
                  120 {isEnglish ? "pages" : "stranica"}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#101e28] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#263e4e]"
              >
                {isEnglish ? "Open catalogue ↗" : "Otvori katalog ↗"}
              </a>

              <a
                href={pdfUrl}
                download="narodni-vez-tradicija-kao-inspiracija.pdf"
                className="inline-flex items-center justify-center rounded-lg border border-[#c5a46d] px-6 py-4 text-sm font-semibold text-[#172b38] transition hover:bg-[#f5f1e9]"
              >
                {isEnglish ? "Download PDF ↓" : "Preuzmi PDF ↓"}
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
