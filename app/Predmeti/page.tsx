
"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Predmeti() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <main className="flex min-h-screen flex-col bg-[#f5f1e9] text-[#172b38]">
      <section className="flex flex-1 items-center justify-center px-6 py-24 text-center">
        <div className="max-w-2xl">
          <div className="mb-8 text-6xl text-[#b58b4d]">✧</div>

          <p className="text-xs font-semibold tracking-[0.3em] text-[#a77c3e]">
            MUSEION · {isEnglish ? "NATIONAL MUSEUM OF ZRENJANIN" : "NARODNI MUZEJ ZRENJANIN"}
          </p>

          <h2 className="mt-6 font-serif text-4xl md:text-6xl">
            {isEnglish ? "Museum objects" : "Predmeti iz depoa"}
          </h2>

          <div className="mx-auto my-8 h-px w-24 bg-[#c49a54]"></div>

          <p className="text-xl leading-9 text-gray-600">
            {isEnglish
              ? "This section is currently under preparation."
              : "Ova sekcija je trenutno u pripremi."}
          </p>

          <p className="mt-4 text-base leading-8 text-gray-500">
            {isEnglish
              ? "Soon, MUSEION will offer you the opportunity to discover selected museum objects that are not part of the permanent exhibition and explore their stories, history and significance."
              : "Uskoro ćete imati priliku da kroz MUSEION otkrijete odabrane muzejske predmete koji nisu deo stalne postavke i upoznate njihove priče, istoriju i značaj."}
          </p>

          <a
            href="/"
            className="mt-10 inline-block border border-[#b58b4d] px-8 py-4 text-sm tracking-widest text-[#172b38] transition hover:bg-[#172b38] hover:text-white"
          >
            {isEnglish ? "BACK TO HOME" : "POVRATAK NA POČETNU"}
          </a>
        </div>
      </section>

      <footer className="bg-[#101e28] px-6 py-10 text-center text-white">
        <h2 className="font-serif text-2xl tracking-[0.2em]">MUSEION</h2>
        <p className="mt-3 text-xs tracking-widest text-[#c5a36b]">
          {isEnglish ? "NATIONAL MUSEUM OF ZRENJANIN" : "NARODNI MUZEJ ZRENJANIN"}
        </p>
        <p className="mt-6 text-xs text-gray-500">
          {isEnglish
            ? "Digital exhibitions · All rights reserved"
            : "Digitalne izložbe · Sva prava zadržana"}
        </p>
      </footer>
    </main>
  );
}
