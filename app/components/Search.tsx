
"use client";

import { useMemo, useState } from "react";

const searchItems = [
  {
    title: "Poštanske marke Malte",
    description: "Digitalna izložba posvećena poštanskim markama Malte.",
    href: "/Izlozbe/postanske-marke-malte",
    keywords:
      "malta poštanske marke filatelija dušan juvanin peđa miletić biljana dimkić krčmar podvodni film",
  },
  {
    title: "Dušan Juvanin",
    description: "Kolekcionar čija je zbirka predstavljena na izložbi.",
    href: "/Izlozbe/postanske-marke-malte",
    keywords: "dušan juvanin kolekcija kolekcionar marke malta",
  },
  {
    title: "Peđa Miletić",
    description: "Autor podvodnog filma prikazanog u okviru izložbe.",
    href: "/Izlozbe/postanske-marke-malte",
    keywords: "peđa miletić podvodni film snimatelj malta",
  },
  {
    title: "Biljana Dimkić Krčmar",
    description: "Autorka i kustoskinja izložbe o poštanskim markama Malte.",
    href: "/Izlozbe/postanske-marke-malte",
    keywords: "biljana dimkić krčmar kustos izložba malta",
  },
  {
    title: "O muzeju",
    description: "Istorija i delatnost Narodnog muzeja Zrenjanin.",
    href: "/Onama",
    keywords: "muzej istorija narodni muzej zrenjanin zbirke",
  },
  {
    title: "Predmeti iz depoa",
    description: "Pogledajte muzejsku građu iz depoa.",
    href: "/Predmeti",
    keywords: "predmeti depo muzejska građa zbirka",
  },
];

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    if (!normalizedQuery) return [];

    return searchItems.filter((item) =>
      normalizeText(
        `${item.title} ${item.description} ${item.keywords}`
      ).includes(normalizedQuery)
    );
  }, [query]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setQuery("");
        }}
        aria-label={isOpen ? "Zatvori pretragu" : "Otvori pretragu"}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#d5ad69] hover:text-[#d5ad69]"
      >
        {isOpen ? (
          <span className="text-2xl leading-none">×</span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-[100] w-[min(90vw,420px)] rounded-xl border border-[#d5ad69]/40 bg-[#101e28] p-5 text-white shadow-2xl">
          <label
            htmlFor="museion-search"
            className="mb-3 block text-sm font-medium text-[#d5ad69]"
          >
            Pretražite MUSEION
          </label>

          <input
            id="museion-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Unesite pojam za pretragu..."
            autoFocus
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-[#d5ad69]"
          />

          <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
            {!query.trim() ? (
              <p className="py-3 text-sm text-white/55">
                Unesite naziv izložbe, osobe ili muzejske zbirke.
              </p>
            ) : results.length > 0 ? (
              results.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg border border-white/10 px-4 py-3 transition hover:border-[#d5ad69]/60 hover:bg-white/5"
                >
                  <span className="block text-sm font-medium text-[#e5c58e]">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-white/65">
                    {item.description}
                  </span>
                </a>
              ))
            ) : (
              <p className="py-3 text-sm text-white/55">
                Nema rezultata za uneti pojam.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
