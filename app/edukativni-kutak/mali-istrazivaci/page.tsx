
"use client";

import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";

export default function YoungExplorersPage() {
  const { language } = useLanguage();
  const en = language === "en";

  const puzzles = [
    {
      number: "01",
      title: en ? "Archaeological discoveries" : "Arheološki predmeti",
      description: en
        ? "Explore objects from the museum's archaeological collection. Put the pieces together and discover the details."
        : "Istraži predmete iz arheološke zbirke muzeja. Sastavi fotografiju i otkrij zanimljive detalje.",
      image: "/edukativni-kutak/arheopredmeti-duplerica.webp",
      href: "/edukativni-kutak/mali-istrazivaci/slagalica-01",
      label: en ? "Start puzzle" : "Započni slagalicu",
    },
    {
      number: "02",
      title: en ? "A mysterious museum object" : "Tajanstveni muzejski predmet",
      description: en
        ? "Take a closer look at an unusual museum object and reconstruct its image piece by piece."
        : "Pažljivo pogledaj neobičan muzejski predmet i sastavi njegovu fotografiju deo po deo.",
      image: "/edukativni-kutak/muzejski-predmet-02.webp",
      href: "/edukativni-kutak/mali-istrazivaci/slagalica-02",
      label: en ? "Start puzzle" : "Započni slagalicu",
    },
  ];

  return (
    <main className="min-h-screen bg-[#101e28] text-[#f5f1e9]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#d5ad69]/10" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <Link
            href="/edukativni-kutak"
            className="text-sm text-[#d5ad69] transition hover:text-white"
          >
            {en ? "← Educational Corner" : "← Edukativni kutak"}
          </Link>

          <p className="mt-12 text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            {en ? "For curious minds · Ages 7–12" : "Za radoznale umove · Uzrast 7–12 godina"}
          </p>

          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            {en ? "Young" : "Mali"}
            <span className="block italic text-[#d5ad69]">
              {en ? "explorers." : "istraživači."}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#c8c5bd] md:text-lg">
            {en
              ? "Welcome, young explorers! Discover museum treasures, solve puzzles and learn something new with every challenge."
              : "Dobro došli, mali istraživači! Otkrijte muzejsko blago, rešavajte slagalice i naučite nešto novo uz svaki izazov."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            {en ? "Discover · Observe · Assemble" : "Otkrij · Posmatraj · Sastavi"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-5xl">
            {en ? "Museum puzzles" : "Muzejske slagalice"}
          </h2>

          <p className="mt-5 leading-8 text-[#b9b9b3]">
            {en
              ? "Choose a picture, select the difficulty and put the museum story back together."
              : "Izaberi fotografiju, odredi težinu i sastavi muzejsku priču deo po deo."}
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {puzzles.map((puzzle) => (
            <Link
              key={puzzle.number}
              href={puzzle.href}
              className="group overflow-hidden border border-white/10 bg-[#172b38] transition duration-300 hover:-translate-y-1 hover:border-[#d5ad69]/60"
            >
              <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#0b151d] p-5">
                <img
                  src={puzzle.image}
                  alt={puzzle.title}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 bg-[#101e28]/90 px-4 py-2 text-xs tracking-[0.2em] text-[#d5ad69]">
                  {en ? "PUZZLE" : "SLAGALICA"} {puzzle.number}
                </span>
              </div>

              <div className="p-7 md:p-9">
                <h3 className="font-serif text-2xl md:text-3xl">
                  {puzzle.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#b9b9b3]">
                  {puzzle.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs uppercase tracking-[0.15em] text-[#d5ad69]">
                    {puzzle.label}
                  </span>
                  <span className="text-xl transition group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-xs text-[#999990] md:flex-row">
          <span>© Narodni muzej Zrenjanin</span>
          <span>MUSEION · {en ? "Young explorers" : "Mali istraživači"}</span>
        </div>
      </footer>
    </main>
  );
}
