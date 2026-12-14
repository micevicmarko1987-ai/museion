
"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function EdukativniKutakPage() {
  const { language } = useLanguage();
  const en = language === "en";

  const categories = [
    {
      number: "01",
      icon: "✳",
      title: en ? "Museum quizzes" : "Muzejski kvizovi",
      description: en
        ? "Test your knowledge of history, art, nature and cultural heritage through engaging questions."
        : "Proveri svoje znanje o istoriji, umetnosti, prirodi i kulturnom nasleđu kroz zanimljiva pitanja.",
      label: en ? "Learn through play" : "Uči kroz igru",
      href: "/edukativni-kutak/kvizovi",
    },
    {
      number: "02",
      icon: "◈",
      title: en ? "Discover an object" : "Upoznaj predmet",
      description: en
        ? "Discover the stories hidden behind objects from the museum collections."
        : "Otkrij priče koje se kriju iza predmeta iz muzejskih zbirki.",
      label: en ? "Explore collections" : "Istraži zbirke",
      href: "/edukativni-kutak/predmeti",
    },
    {
      number: "03",
      icon: "✧",
      title: en ? "Young explorers" : "Mali istraživači",
      description: en
        ? "Puzzles, creative challenges and activities for curious young minds."
        : "Zagonetke, kreativni izazovi i aktivnosti za radoznale mlade istraživače.",
      label: en ? "Discover and explore" : "Otkrij i istraži",
      href: "/edukativni-kutak/mali-istrazivaci",
    },
    {
      number: "04",
      icon: "❧",
      title: en ? "Museum stories" : "Muzejske priče",
      description: en
        ? "Meet the people, events and traditions that shaped the history of Banat."
        : "Upoznaj ljude, događaje i običaje koji su oblikovali istoriju Banata.",
      label: en ? "Stories from the past" : "Priče iz prošlosti",
      href: "/edukativni-kutak/muzejske-price",
    },
    {
      number: "05",
      icon: "▤",
      title: en ? "For teachers" : "Za nastavnike",
      description: en
        ? "Educational resources and ideas connecting museum heritage with classroom learning."
        : "Edukativni materijali i ideje koji povezuju muzejsko nasleđe i nastavu.",
      label: en ? "Teaching resources" : "Materijali za nastavu",
      href: "/edukativni-kutak/za-nastavnike",
    },
  ];

  return (
    <main className="min-h-screen bg-[#101e28] text-[#f5f1e9]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#d5ad69]/10" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#d5ad69]/10" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#d5ad69]">
            {en
              ? "National Museum Zrenjanin · Educational programme"
              : "Narodni muzej Zrenjanin · Edukativni program"}
          </p>

          <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
            {en ? "Knowledge begins with" : "Znanje počinje"}
            <span className="block italic text-[#d5ad69]">
              {en ? "discovery." : "otkrivanjem."}
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#c8c5bd] md:text-lg">
            {en
              ? "Welcome to the Educational Corner of the National Museum Zrenjanin. A place where the past becomes fascinating, objects tell stories and learning becomes an adventure for all generations."
              : "Dobro došli u Edukativni kutak Narodnog muzeja Zrenjanin. Mesto gde prošlost postaje zanimljiva, predmeti pričaju priče, a učenje postaje avantura za sve generacije."}
          </p>

          <a
            href="#sadrzaji"
            className="mt-10 inline-flex items-center gap-4 border border-[#d5ad69] px-7 py-4 text-xs uppercase tracking-[0.2em] text-[#d5ad69] transition hover:bg-[#d5ad69] hover:text-[#101e28]"
          >
            {en ? "Explore activities" : "Istraži sadržaje"}
            <span>↓</span>
          </a>
        </div>
      </section>

      {/* CATEGORY INTRODUCTION */}
      <section
        id="sadrzaji"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            {en ? "Discover. Learn. Explore." : "Otkrij. Nauči. Istraži."}
          </p>

          <h2 className="font-serif text-3xl md:text-5xl">
            {en ? "A world of knowledge in one place" : "Svet znanja na jednom mestu"}
          </h2>

          <p className="mt-6 leading-8 text-[#b9b9b3]">
            {en
              ? "Choose a topic that interests you and explore museum heritage through stories, challenges and interactive activities."
              : "Izaberi oblast koja te zanima i istraži muzejsko nasleđe kroz priče, zadatke i interaktivne sadržaje."}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.number}
              href={category.href}
              className="group flex min-h-[310px] flex-col justify-between border border-white/10 bg-[#172b38] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d5ad69]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#d5ad69]">
                    {category.number}
                  </span>
                  <span className="text-3xl text-[#d5ad69]">
                    {category.icon}
                  </span>
                </div>

                <h3 className="mt-10 font-serif text-2xl">
                  {category.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#b9b9b3]">
                  {category.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs uppercase tracking-[0.15em] text-[#d5ad69]">
                  {category.label}
                </span>
                <span className="transition group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MUSEUM MESSAGE */}
      <section className="border-y border-white/10 bg-[#172b38]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
              {en ? "The museum is a place of discovery" : "Muzej je mesto otkrivanja"}
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              {en ? "Every object has a story." : "Svaki predmet ima priču."}
              <span className="block italic text-[#d5ad69]">
                {en ? "Every story carries knowledge." : "Svaka priča nosi znanje."}
              </span>
            </h2>
          </div>

          <p className="text-base leading-8 text-[#c8c5bd]">
            {en
              ? "Museum collections are an endless source of knowledge about people, time and the world around us. Through educational activities, we aim to bring this heritage closer to children, young people, families and teachers."
              : "Muzejske zbirke predstavljaju neiscrpan izvor znanja o ljudima, vremenu i prostoru u kojem živimo. Kroz edukativne sadržaje želimo da to nasleđe približimo deci, mladima, porodicama i nastavnicima."}
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-xs text-[#999990] md:flex-row">
        <span>© Narodni muzej Zrenjanin</span>
        <span>MUSEION · {en ? "Educational Corner" : "Edukativni kutak"}</span>
      </footer>
    </main>
  );
}
