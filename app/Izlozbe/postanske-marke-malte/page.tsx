
"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  {
    src: "/images/postanske-marke-malte/istorijska-zbirka.webp",
    title: "Istorijski pregled malteške filatelije",
    description:
      "Izbor poštanskih maraka koji svedoči o razvoju poštanskog saobraćaja i filatelije na Malti.",
  },
  {
    src: "/images/postanske-marke-malte/marke-ptice.webp",
    title: "Priroda na poštanskim markama",
    description:
      "Motivi ptica i prirodnog bogatstva na izdanjima malteške pošte.",
  },
  {
    src: "/images/postanske-marke-malte/malteski-red.webp",
    title: "Suvereni malteški viteški red",
    description:
      "Posebno mesto u postavci zauzimaju izdanja Suverenog malteškog viteškog reda.",
  },
  {
    src: "/images/postanske-marke-malte/podvodni-svet.webp",
    title: "Podvodni svet – nasleđe Peđe Miletića",
    description:
      "Poštanske marke nastale prema kadrovima podvodnog filma Peđe Miletića. Dve marke prvi put su predstavljene 9. maja 2024. godine.",
  },
];

export default function ExhibitionPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const closePhoto = () => setSelectedPhoto(null);

  const showPrevious = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(
        (selectedPhoto - 1 + photos.length) % photos.length
      );
    }
  };

  const showNext = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto((selectedPhoto + 1) % photos.length);
    }
  };

  return (
    <main className="min-h-screen bg-[#0b1420] text-[#f4f0e8]">
      <section className="relative overflow-hidden border-b border-[#c5a46d]/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,145,85,0.18),transparent_55%)]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 md:px-12 md:pb-28 md:pt-16">
          <a
            href="/"
            className="text-xs uppercase tracking-[0.25em] text-[#c5a46d] transition hover:text-white"
          >
            ← MUSEION / Digital exhibitions
          </a>

          <div className="mt-20 max-w-5xl md:mt-28">
            <p className="mb-7 text-xs font-medium uppercase tracking-[0.35em] text-[#c5a46d]">
              Aktuelna izložba · Narodni muzej Zrenjanin
            </p>

            <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
              Poštanske marke
              <br />
              <span className="text-[#c5a46d]">Malte</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#c5c4c0] md:text-xl">
              Iz zbirke Dušana Juvanina
            </p>

            <div className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-[#c5a46d]/25 pt-8 text-sm">
              <div>
                <p className="text-[#9b9b98]">Otvaranje izložbe</p>
                <p className="mt-2 text-base">4. decembar 2026. u 19 časova</p>
              </div>

              <div>
                <p className="text-[#9b9b98]">Mesto</p>
                <p className="mt-2 text-base">Mali salon, Zrenjanin</p>
              </div>

              <div>
                <p className="text-[#9b9b98]">Trajanje</p>
                <p className="mt-2 text-base">
                  Do druge polovine januara 2027.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1fr_2fr] md:px-12 md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c5a46d]">
            O izložbi
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
            Ostrvo ispričano kroz poštanske marke
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#c5c4c0] md:text-lg">
          <p>
            Izložba predstavlja istoriju poštanskog saobraćaja i poštanskih
            maraka Malte, od ranog perioda britanske kolonijalne uprave do
            savremenih izdanja.
          </p>

          <p>
            Posebna pažnja posvećena je markama Suverenog malteškog viteškog
            reda, kao i različitim motivima koji kroz filateliju otkrivaju
            istoriju, kulturu i prirodno bogatstvo Malte.
          </p>

          <p>
            Postavka je zasnovana na kolekciji Dušana Juvanina, kolekcionara
            iz Zrenjanina koji se filatelijom bavi od detinjstva.
          </p>
        </div>
      </section>

      <section className="border-y border-[#c5a46d]/15 bg-[#101d2b]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c5a46d]">
              Digitalna postavka
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Priče u malom formatu
            </h2>

            <p className="mt-5 leading-7 text-[#b8b9b8]">
              Svaka marka predstavlja mali dokument vremena, prostora i ljudi
              koji su ostavili trag u istoriji Malte.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {photos.map((photo, index) => (
              <article
                key={photo.src}
                className={`group overflow-hidden border border-[#c5a46d]/15 bg-[#0b1420] ${
                  index === 0 || index === 3 ? "md:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(index)}
                  className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden text-left"
                  aria-label={`Uvećaj fotografiju: ${photo.title}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute bottom-4 right-4 bg-[#0b1420]/80 px-4 py-2 text-xs uppercase tracking-widest text-[#c5a46d] opacity-0 transition group-hover:opacity-100">
                    Uvećaj fotografiju +
                  </span>
                </button>

                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-2xl">{photo.title}</h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#aeb0b0]">
                    {photo.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1fr_2fr] md:px-12 md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c5a46d]">
            Poseban omaž
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
            U znak sećanja na Peđu Miletića
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#c5c4c0] md:text-lg">
          <p>
            Izložba je posvećena Peđi Miletiću (1977–2025), Zrenjanincu koji je
            živeo i radio na Malti, producentu i direktoru fotografije.
          </p>

          <p>
            Poseban deo postavke čine originalne poštanske marke nastale prema
            kadrovima njegovog podvodnog filma. Dve marke prvi put su
            predstavljene 9. maja 2024. godine.
          </p>

          <p>
            Autorka izložbe je muzejska savetnica Biljana Dimkić Krčmar.
            Organizatori su Narodni muzej Zrenjanin i Lux Banatica.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#c5a46d]/20 px-6 py-10 text-center">
        <p className="font-serif text-2xl tracking-[0.2em] text-[#c5a46d]">
          MUSEION
        </p>

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#858b91]">
          Digital exhibitions · Narodni muzej Zrenjanin
        </p>
      </footer>

      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={closePhoto}
          role="dialog"
          aria-modal="true"
          aria-label="Uvećana fotografija"
        >
          <button
            type="button"
            onClick={closePhoto}
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#c5a46d] hover:text-[#c5a46d]"
            aria-label="Zatvori fotografiju"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#c5a46d] hover:text-[#c5a46d] md:left-8"
            aria-label="Prethodna fotografija"
          >
            ‹
          </button>

          <div
            className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[75vh] w-full">
              <Image
                src={photos[selectedPhoto].src}
                alt={photos[selectedPhoto].title}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5 text-center">
              <h3 className="font-serif text-xl text-white md:text-2xl">
                {photos[selectedPhoto].title}
              </h3>

              <p className="mt-2 text-sm text-[#c5a46d]">
                {selectedPhoto + 1} / {photos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#c5a46d] hover:text-[#c5a46d] md:right-8"
            aria-label="Sledeća fotografija"
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
