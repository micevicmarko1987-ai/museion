
"use client";

import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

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

          <a href="/DigitalnaIzdanja" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "Digital publications" : "Digitalna izdanja"}
          </a>

          <a href="/Predmeti" className="transition hover:text-[#d5ad69]">
            {isEnglish ? "Museum objects" : "Predmeti iz depoa"}
          </a>

          <a
            href="/edukativni-kutak"
            className="transition hover:text-[#d5ad69]"
          >
            {isEnglish ? "Educational Corner" : "Edukativni kutak"}
          </a>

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
