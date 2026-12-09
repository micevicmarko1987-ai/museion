
"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  {
    src: "/images/postanske-marke-malte/istorijska-zbirka.webp",
    title: "Istorija poštanskih maraka Malte",
    description:
      "Pregled malteške filatelije od najranijih perioda britanske kolonijalne uprave do savremenih izdanja.",
  },
  {
    src: "/images/postanske-marke-malte/marke-ptice.webp",
    title: "Motivi na poštanskim markama",
    description:
      "Različiti motivi predstavljeni kroz izdanja malteške pošte.",
  },
  {
    src: "/images/postanske-marke-malte/malteski-red.webp",
    title: "Suvereni malteški vojni red",
    description:
      "Poseban osvrt na poštanske marke koje izdaje Suvereni malteški vojni red.",
  },
  {
    src: "/images/postanske-marke-malte/podvodni-svet.webp",
    title: "Podvodni svet – Peđa Miletić",
    description:
      "Originalne poštanske marke nastale frejmovima podvodnog filma Peđe Miletića. Dve marke prvi put su objavljene 9. maja 2024. godine.",
  },
  {
    src: "/images/postanske-marke-malte/Marke%201.webp",
    title: "Marke 1",
    description: "Fotografija iz postavke izložbe „Poštanske marke Malte“.",
  },
  {
    src: "/images/postanske-marke-malte/Marke%202.webp",
    title: "Marke 2",
    description: "Fotografija iz postavke izložbe „Poštanske marke Malte“.",
  },
  {
    src: "/images/postanske-marke-malte/Marke%203.webp",
    title: "Marke 3",
    description: "Fotografija iz postavke izložbe „Poštanske marke Malte“.",
  },
  {
    src: "/images/postanske-marke-malte/Marke%204.webp",
    title: "Marke 4",
    description: "Fotografija iz postavke izložbe „Poštanske marke Malte“.",
  },
  {
    src: "/images/postanske-marke-malte/Marke%205.webp",
    title: "Marke 5",
    description: "Fotografija iz postavke izložbe „Poštanske marke Malte“.",
  },
];

const quizQuestions = [
  {
    question: "Koja je osnovna tema izložbe?",
    options: [
      "Poštanske marke Malte",
      "Istorija pomorstva Malte",
      "Arhitektura Malte",
    ],
    correct: 0,
    explanation:
      "Izložba predstavlja filatelističku kolekciju Dušana Juvanina posvećenu Malti.",
  },
  {
    question: "Ko je autorka izložbe?",
    options: [
      "Dušan Juvanin",
      "Biljana Dimkić Krčmar",
      "Peđa Miletić",
    ],
    correct: 1,
    explanation:
      "Autorka izložbe je kustoskinja Narodnog muzeja Zrenjanin Biljana Dimkić Krčmar.",
  },
  {
    question:
      "Koji period obuhvata predstavljena istorija poštanskog saobraćaja na Malti?",
    options: [
      "Od antičkog perioda do srednjeg veka",
      "Od britanske kolonijalne uprave do savremenih izdanja",
      "Samo period nakon Drugog svetskog rata",
    ],
    correct: 1,
    explanation:
      "Kolekcija prati istoriju od najranijih perioda britanske kolonijalne uprave do savremenih izdanja.",
  },
  {
    question:
      "Čiji podvodni film je poslužio za nastanak originalnih poštanskih maraka?",
    options: [
      "Dušana Juvanina",
      "Biljane Dimkić Krčmar",
      "Peđe Miletića",
    ],
    correct: 2,
    explanation:
      "Frejmovi podvodnog filma producenta i snimatelja Peđe Miletića iskorišćeni su za nastanak originalnih maraka.",
  },
  {
    question:
      "Kada su prvi put objavljene dve marke nastale od frejmova podvodnog filma?",
    options: [
      "9. maja 2024. godine",
      "4. decembra 2026. godine",
      "15. januara 2025. godine",
    ],
    correct: 0,
    explanation:
      "Dve marke prvi put su objavljene 9. maja 2024. godine.",
  },
];

export default function ExhibitionPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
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

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === quizQuestions[currentQuestion].correct) {
      setScore((previousScore) => previousScore + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  const currentQuizQuestion = quizQuestions[currentQuestion];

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
                <p className="mt-2 text-base">
                  4. decembar 2026. u 19 časova
                </p>
              </div>

              <div>
                <p className="text-[#9b9b98]">Mesto</p>
                <p className="mt-2 text-base">
                  Mali salon, Narodni muzej Zrenjanin
                </p>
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
            Istorija Malte kroz poštanske marke
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#c5c4c0] md:text-lg">
          <p>
            Kroz bogatu filatelističku kolekciju, publici će biti prikazana
            istorija poštanskog saobraćaja na Malti, prateći najranije periode
            britanske kolonijalne uprave, pa sve do savremenih izdanja, sa
            posebnim osvrtom na poštanske marke koje izdaje Suvereni malteški
            vojni red.
          </p>

          <p>
            Izložbu prati katalog na kom su zajedno radili kustoskinja
            Biljana Dimkić Krčmar i kolekcionar Dušan Juvanin.
          </p>

          <p>
            Autorka izložbe je kustoskinja zrenjaninskog muzeja Biljana
            Dimkić Krčmar, a organizatori su Narodni muzej Zrenjanin i
            Lux Banatica.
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
              Svaka marka predstavlja deo bogate filatelističke kolekcije
              koja prikazuje istoriju poštanskog saobraćaja na Malti.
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
                  <h3 className="font-serif text-2xl">
                    {photo.title}
                  </h3>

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
            Posvećeno Peđi Miletiću
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
            U znak sećanja na Peđu Miletića
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-[#c5c4c0] md:text-lg">
          <p>
            Izložba „Poštanske marke Malte – iz zbirke Dušana Juvanina“
            posvećena je producentu i snimatelju Peđi Miletiću, prerano
            preminulom Zrenjanincu koji je živeo i radio na Malti.
          </p>

          <p>
            Peđa Miletić (1977–2025) bio je producent, snimatelj i vlasnik
            produkcijske kuće Monolith na Malti. Među filmskim i televizijskim
            naslovima na kojima je radio nalaze se Rose Island (2020),
            Cagefighter (2021), Starfish (2023) i Blood on the Crown (2021),
            istorijski film o događajima Sette Giugno, nagrađen na Malta
            Film Awards.
          </p>

          <p>
            Takođe je radio podvodna snimanja i dokumentarne filmove,
            uključujući projekte sa Alanom Deidunom i MIA Fondation.
            Upravo je podvodni film čiji su frejmovi iskorišćeni za
            poštanske marke.
          </p>

          <p>
            Dve marke prvi put su objavljene 9. maja 2024. godine.
          </p>
        </div>
      </section>

      <section className="border-t border-[#c5a46d]/15 bg-[#101d2b]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1fr_2fr] md:px-12 md:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c5a46d]">
              O kolekcionaru
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
              Dušan Juvanin
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#c5c4c0] md:text-lg">
            <p>
              Kolekcionar Dušan Juvanin je Zrenjaninac koji od detinjstva
              sakuplja razglednice Zrenjanina iz različitih perioda, zatim
              značke vezane kako za istoriju grada, tako i za značajna
              privredna preduzeća u istom.
            </p>

            <p>
              Uporedo sakuplja i lokalnu periodiku i bavi se filatelijom.
            </p>
          </div>
        </div>
      </section>

      {/* KVIZ */}
      <section className="relative overflow-hidden border-y border-[#c5a46d]/20 bg-[#0b1420]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,145,85,0.12),transparent_65%)]" />

        <div className="relative mx-auto max-w-4xl px-6 py-20 md:px-12 md:py-28">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#c5a46d]">
              Testirajte svoje znanje
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Koliko poznajete Maltu?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#b8b9b8]">
              Odgovorite na pet pitanja i proverite koliko ste zapamtili
              o izložbi „Poštanske marke Malte“.
            </p>
          </div>

          <div className="border border-[#c5a46d]/25 bg-[#101d2b] p-6 md:p-10">
            {!quizFinished ? (
              <>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#c5a46d]">
                    Pitanje {currentQuestion + 1} od {quizQuestions.length}
                  </p>

                  <p className="text-sm text-[#aeb0b0]">
                    Rezultat: {score}/{quizQuestions.length}
                  </p>
                </div>

                <div className="mb-8 h-1 w-full bg-[#263442]">
                  <div
                    className="h-1 bg-[#c5a46d] transition-all duration-500"
                    style={{
                      width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                <h3 className="mb-8 font-serif text-2xl leading-snug md:text-3xl">
                  {currentQuizQuestion.question}
                </h3>

                <div className="space-y-3">
                  {currentQuizQuestion.options.map((option, index) => {
                    const isCorrect =
                      index === currentQuizQuestion.correct;
                    const isSelected = selectedAnswer === index;

                    let answerStyle =
                      "border-[#c5a46d]/20 bg-[#0b1420] hover:border-[#c5a46d] hover:bg-[#172638]";

                    if (selectedAnswer !== null && isCorrect) {
                      answerStyle =
                        "border-emerald-500 bg-emerald-500/10 text-emerald-300";
                    } else if (isSelected && !isCorrect) {
                      answerStyle =
                        "border-red-500 bg-red-500/10 text-red-300";
                    } else if (selectedAnswer !== null) {
                      answerStyle =
                        "border-[#c5a46d]/10 bg-[#0b1420] opacity-50";
                    }

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleAnswer(index)}
                        disabled={selectedAnswer !== null}
                        className={`flex w-full items-center gap-4 border p-5 text-left text-sm transition duration-300 md:text-base ${answerStyle}`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-current text-xs">
                          {String.fromCharCode(65 + index)}
                        </span>

                        <span>{option}</span>

                        {selectedAnswer !== null && isCorrect && (
                          <span className="ml-auto text-lg">✓</span>
                        )}

                        {isSelected && !isCorrect && (
                          <span className="ml-auto text-lg">×</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div
                    className={`mt-6 border p-5 ${
                      selectedAnswer === currentQuizQuestion.correct
                        ? "border-emerald-500/40 bg-emerald-500/5"
                        : "border-red-500/40 bg-red-500/5"
                    }`}
                  >
                    <p
                      className={`font-medium ${
                        selectedAnswer === currentQuizQuestion.correct
                          ? "text-emerald-300"
                          : "text-red-300"
                      }`}
                    >
                      {selectedAnswer === currentQuizQuestion.correct
                        ? "Tačan odgovor!"
                        : "Nije tačno. Pokušajte sledeći put!"}
                    </p>

                    <p className="mt-2 text-sm leading-7 text-[#c5c4c0]">
                      {currentQuizQuestion.explanation}
                    </p>
                  </div>
                )}

                {selectedAnswer !== null && (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="mt-8 w-full bg-[#c5a46d] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b1420] transition hover:bg-[#e0c18b]"
                  >
                    {currentQuestion === quizQuestions.length - 1
                      ? "Prikaži rezultat"
                      : "Sledeće pitanje →"}
                  </button>
                )}
              </>
            ) : (
              <div className="py-8 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-[#c5a46d]">
                  Kraj kviza
                </p>

                <h3 className="mt-6 font-serif text-5xl text-[#c5a46d] md:text-7xl">
                  {score} / {quizQuestions.length}
                </h3>

                <p className="mt-5 font-serif text-2xl">
                  {score === 5
                    ? "Savršeno!"
                    : score >= 3
                      ? "Odličan rezultat!"
                      : score >= 1
                        ? "Dobar početak!"
                        : "Vreme je za novo upoznavanje izložbe!"}
                </p>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#b8b9b8]">
                  {score === 5
                    ? "Pokazali ste odlično poznavanje izložbe i priče o poštanskim markama Malte."
                    : "Hvala što ste učestvovali! Možete ponovo pokušati i proveriti koliko ste naučili o izložbi."}
                </p>

                <button
                  type="button"
                  onClick={restartQuiz}
                  className="mt-10 border border-[#c5a46d] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a46d] transition hover:bg-[#c5a46d] hover:text-[#0b1420]"
                >
                  Pokušaj ponovo ↻
                </button>
              </div>
            )}
          </div>

          <p className="mt-6 text-center text-xs tracking-wide text-[#858b91]">
            Kviz možete rešavati neograničen broj puta.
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
