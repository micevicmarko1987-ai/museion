
"use client";

import { useState } from "react";
import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [menuOpen, setMenuOpen] = useState(false);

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

  const navItems = [
    { href: "/", sr: "Početna", en: "Home" },
    { href: "/#izlozbe", sr: "Izložbe", en: "Exhibitions" },
    {
      href: "/DigitalnaIzdanja",
      sr: "Digitalna izdanja",
      en: "Digital publications",
    },
    {
      href: "/Predmeti",
      sr: "Predmeti iz depoa",
      en: "Museum objects",
    },
    { href: "/Onama", sr: "O muzeju", en: "About the museum" },
    { href: "/#kontakt", sr: "Kontakt", en: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101e28] text-white shadow-lg">
      <div className="mx-auto flex max-w-[1450px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <a href="/" className="flex items-center gap-3">
          <div className="text-3xl text-[#d5ad69] sm:text-4xl">♜</div>

          <div>
            <h1 className="font-serif text-xl tracking-[0.16em] sm:text-2xl">
              MUSEION
            </h1>

            <p className="text-[8px] tracking-[0.2em] text-[#d5ad69] sm:text-[9px] sm:tracking-[0.25em]">
              {isEnglish ? "DIGITAL EXHIBITIONS" : "DIGITALNE IZLOŽBE"}
            </p>

            <p className="mt-1 text-[7px] tracking-[0.12em] text-gray-400 sm:text-[8px] sm:tracking-[0.15em]">
              {isEnglish
                ? "NATIONAL MUSEUM OF ZRENJANIN"
                : "NARODNI MUZEJ ZRENJANIN"}
            </p>
          </div>
        </a>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitch />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={isEnglish ? "Open menu" : "Otvori meni"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center border border-[#d5ad69]/50 text-2xl text-[#d5ad69]"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs md:flex md:text-sm">
          {navItems.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#d5ad69]"
            >
              {isEnglish ? item.en : item.sr}
            </a>
          ))}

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

          {navItems.slice(4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#d5ad69]"
            >
              {isEnglish ? item.en : item.sr}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <LanguageSwitch />
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#101e28] px-5 py-4 md:hidden">
          <div className="flex flex-col">
            {navItems.slice(0, 4).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 text-sm transition hover:text-[#d5ad69]"
              >
                {isEnglish ? item.en : item.sr}
              </a>
            ))}

            <a
              href="/edukativni-kutak"
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/10 py-3 text-sm font-medium text-[#d5ad69]"
            >
              {isEnglish ? "Educational Corner" : "Edukativni kutak"}
            </a>

            {educationalItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 pl-5 text-sm text-gray-300 transition hover:text-[#d5ad69]"
              >
                {isEnglish ? item.en : item.sr}
              </a>
            ))}

            {navItems.slice(4).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 text-sm transition hover:text-[#d5ad69]"
              >
                {isEnglish ? item.en : item.sr}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
