
"use client";

import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";

export default function MuseumQuizzesPage() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <main className="min-h-screen bg-[#101e28] text-[#f5f1e9]">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <Link
            href="/edukativni-kutak"
            className="text-sm text-[#d5ad69] transition hover:text-white"
          >
            {en ? "← Educational Corner" : "← Edukativni kutak"}
          </Link>

          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            MUSEION · {en ? "Explore and learn" : "Istraži i nauči"}
          </p>

          <h1 className="mt-5 font-serif text-4xl md:text-6xl">
            {en ? "Museum quizzes and games" : "Muzejski kvizovi i igre"}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#c8c5bd]">
            {en
              ? "Discover the museum collections, explore the past and test your knowledge through interactive quizzes and games."
              : "Upoznaj muzejske zbirke, istraži prošlost i proveri svoje znanje kroz interaktivne kvizove i igre."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#d5ad69]">
            {en ? "Available activities" : "Dostupne aktivnosti"}
          </p>

          <h2 className="mt-3 font-serif text-3xl">
            {en ? "Choose your challenge" : "Izaberi svoj izazov"}
          </h2>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {/* ARHEOLOSKI KVIZ */}

          <article className="group overflow-hidden border border-white/10 bg-[#172b38] transition hover:border-[#d5ad69]/60">
            <div className="h-64 overflow-hidden bg-[#0b151d]">
              <img
                src="/edukativni-kutak/arheopredmeti-duplerica.webp"
                alt={
                  en
                    ? "Archaeological objects from the museum collection"
                    : "Arheološki predmeti iz muzejske zbirke"
                }
                className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#d5ad69]">
                {en ? "Archaeology" : "Arheologija"}
              </p>

              <h3 className="mt-4 font-serif text-2xl leading-snug">
                {en
                  ? "Secrets of Banat's Past"
                  : "Tajne prošlosti Banata"}
              </h3>

              <p className="mt-4 min-h-20 text-sm leading-7 text-[#c8c5bd]">
                {en
                  ? "Explore prehistoric and medieval heritage and discover the archaeological stories of the Middle Banat."
                  : "Istraži praistorijsko i srednjovekovno nasleđe i upoznaj arheološke priče srednjeg Banata."}
              </p>

              <div className="mt-5 flex gap-3 text-xs text-[#b9b9b3]">
                <span>{en ? "10 questions" : "10 pitanja"}</span>
                <span>·</span>
                <span>{en ? "Interactive quiz" : "Interaktivni kviz"}</span>
              </div>

              <Link
                href="/edukativni-kutak/kvizovi/arheologija"
                className="mt-7 inline-flex w-full items-center justify-center bg-[#d5ad69] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#101e28] transition hover:bg-[#e6c58c]"
              >
                {en ? "Start the quiz →" : "Započni kviz →"}
              </Link>
            </div>
          </article>

          {/* MUZEJSKA MEMORIJA */}

          <article className="group overflow-hidden border border-white/10 bg-[#172b38] transition hover:border-[#d5ad69]/60">
            <div className="h-64 overflow-hidden bg-[#0b151d]">
              <img
                src="/memorija/predmet-03.webp"
                alt={
                  en
                    ? "Museum collection object"
                    : "Predmet iz muzejske zbirke"
                }
                className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#d5ad69]">
                {en ? "Memory game" : "Igra memorije"}
              </p>

              <h3 className="mt-4 font-serif text-2xl leading-snug">
                {en ? "Museum memory" : "Muzejska memorija"}
              </h3>

              <p className="mt-4 min-h-20 text-sm leading-7 text-[#c8c5bd]">
                {en
                  ? "Discover museum objects through an engaging memory game. Find all ten matching pairs and test your observation skills."
                  : "Upoznaj muzejske predmete kroz zanimljivu igru memorije. Pronađi svih deset parova i proveri svoje pamćenje i zapažanje."}
              </p>

              <div className="mt-5 flex gap-3 text-xs text-[#b9b9b3]">
                <span>{en ? "10 pairs" : "10 parova"}</span>
                <span>·</span>
                <span>{en ? "Memory game" : "Igra pamćenja"}</span>
              </div>

              <Link
                href="/edukativni-kutak/kvizovi/muzejska-memorija"
                className="mt-7 inline-flex w-full items-center justify-center bg-[#d5ad69] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#101e28] transition hover:bg-[#e6c58c]"
              >
                {en ? "Start the game →" : "Pokreni igru →"}
              </Link>
            </div>
          </article>

        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-xs text-[#999990]">
          © Narodni muzej Zrenjanin · MUSEION
        </div>
      </footer>
    </main>
  );
}
