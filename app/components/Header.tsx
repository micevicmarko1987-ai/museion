
"use client";

import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const educationalItems = [
    {
      href: "/edukativni-kutak/mali-istrazivaci",
      sr: "Slagalice",
      en: "Puzzles",
    },
    {
      href: "/edukativni-kutak/kvizovi",
      sr: "Kvizovi",
      en: "Quizzes",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101e28] text-white shadow-lg">
      <div className="mx-auto flex max-w-[1450px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="/" className="flex items-center gap-3">
          <div className="text-4xl text-[#d5ad69]">♜</div>

          <div>
            <h1 className="font-serif text-2xl tracking-[0.16em]">
              MUSEION
            </h1>

            <p className="text-[9px] tracking-[0.25em] text-[#d5ad69]">
              {isEnglish ? "DIGITAL EXHIBITIONS" : "DIGITALNE IZLOŽBE"}
            </p>

            <p className="mt-1 text-[8px] tracking-[0.15em] text-gray-400">
              {isEnglish
                ? "NATIONAL MUSEUM OF ZRENJANIN"
                : "NARODNI MUZEJ ZRENJANIN"}
            </p>
          </div>
        </a>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs md:text-sm">
          <a href="/" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "Home" : "Početna"}
          </a>

          <a href="/#izlozbe" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "Exhibitions" : "Izložbe"}
          </a>

          <a
            href="/DigitalnaIzdanja"
            className="transition hover:text-[#d5ad69]"
          >
            {isEnglish ? "Digital publications" : "Digitalna izdanja"}
          </a>

          <a
            href="/Predmeti"
            className="transition hover:text-[#d5ad69]"
          >
            {isEnglish ? "Museum objects" : "Predmeti iz depoa"}
          </a>

          <div className="group relative">
            <a
              href="/edukativni-kutak"
              className="flex items-center gap-1 py-2 transition hover:text-[#d5ad69]"
            >
              {isEnglish ? "Educational Corner" : "Edukativni kutak"}
              <span className="text-[10px]">▼</span>
            </a>

            <div className="invisible absolute left-0 top-full z-50 min-w-[220px] translate-y-2 border border-white/10 bg-[#101e28] py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {educationalItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-5 py-3 text-sm text-gray-200 transition hover:bg-white/5 hover:text-[#d5ad69]"
                >
                  {isEnglish ? item.en : item.sr}
                </a>
              ))}
            </div>
          </div>

          <a href="/Onama" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "About the museum" : "O muzeju"}
          </a>

          <a href="/#kontakt" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "Contact" : "Kontakt"}
          </a>
        </nav>

        <LanguageSwitch />
      </div>
    </header>
  );
}
