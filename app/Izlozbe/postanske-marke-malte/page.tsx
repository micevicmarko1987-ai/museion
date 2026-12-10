
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

export default function ExhibitionPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const galleryRef = useRef<HTMLDivElement>(null);

  const photos = [
    {
      src: "/images/postanske-marke-malte/istorijska-zbirka.webp",
      title: isEnglish ? "History of Maltese postage stamps" : "Istorija poštanskih maraka Malte",
      description: isEnglish
        ? "An overview of Maltese philately, from the earliest periods of British colonial administration to contemporary issues."
        : "Pregled malteške filatelije od najranijih perioda britanske kolonijalne uprave do savremenih izdanja.",
    },
    {
      src: "/images/postanske-marke-malte/marke-ptice.webp",
      title: isEnglish ? "Motifs on postage stamps" : "Motivi na poštanskim markama",
      description: isEnglish
        ? "Various motifs presented through issues of the Maltese postal service."
        : "Različiti motivi predstavljeni kroz izdanja malteške pošte.",
    },
    {
      src: "/images/postanske-marke-malte/malteski-red.webp",
      title: isEnglish ? "Sovereign Military Order of Malta" : "Suvereni malteški vojni red",
      description: isEnglish
        ? "A special look at postage stamps issued by the Sovereign Military Order of Malta."
        : "Poseban osvrt na poštanske marke koje izdaje Suvereni malteški vojni red.",
    },
    {
      src: "/images/postanske-marke-malte/podvodni-svet.webp",
      title: isEnglish ? "Underwater world – Peđa Miletić" : "Podvodni svet – Peđa Miletić",
      description: isEnglish
        ? "Original postage stamps created from frames of Peđa Miletić's underwater film. Two stamps were first issued on 9 May 2024."
        : "Originalne poštanske marke nastale frejmovima podvodnog filma Peđe Miletića. Dve marke prvi put su objavljene 9. maja 2024. godine.",
    },
    ...Array.from({ length: 17 }, (_, index) => {
      const number = index + 1;

      return {
        src: `/images/postanske-marke-malte/Marke%20%28${number}%29.webp`,
        title: "",
        description: isEnglish
          ? 'A photograph from the exhibition "Postage Stamps of Malta".'
          : 'Fotografija iz postavke izložbe „Poštanske marke Malte“.',
      };
    }),
  ];

  const quizQuestions = [
    {
      question: isEnglish
        ? "What is the main theme of the exhibition?"
        : "Koja je osnovna tema izložbe?",
      options: isEnglish
        ? ["Postage stamps of Malta", "History of Maltese maritime navigation", "Architecture of Malta"]
        : ["Poštanske marke Malte", "Istorija pomorstva Malte", "Arhitektura Malte"],
      correct: 0,
      explanation: isEnglish
        ? "The exhibition presents Dušan Juvanin's philatelic collection dedicated to Malta."
        : "Izložba predstavlja filatelističku kolekciju Dušana Juvanina posvećenu Malti.",
    },
    {
      question: isEnglish
        ? "Who is the author of the exhibition?"
        : "Ko je autorka izložbe?",
      options: isEnglish
        ? ["Dušan Juvanin", "Biljana Dimkić Krčmar", "Peđa Miletić"]
        : ["Dušan Juvanin", "Biljana Dimkić Krčmar", "Peđa Miletić"],
      correct: 1,
      explanation: isEnglish
        ? "The exhibition was created by Biljana Dimkić Krčmar, curator at the National Museum of Zrenjanin."
        : "Autorka izložbe je kustoskinja Narodnog muzeja Zrenjanin Biljana Dimkić Krčmar.",
    },
    {
      question: isEnglish
        ? "Which period does the presented history of postal services in Malta cover?"
        : "Koji period obuhvata predstavljena istorija poštanskog saobraćaja na Malti?",
      options: isEnglish
        ? [
            "From antiquity to the Middle Ages",
            "From British colonial administration to contemporary issues",
            "Only the period after the Second World War",
          ]
        : [
            "Od antičkog perioda do srednjeg veka",
            "Od britanske kolonijalne uprave do savremenih izdanja",
            "Samo period nakon Drugog svetskog rata",
          ],
      correct: 1,
      explanation: isEnglish
        ? "The collection follows the history from the earliest periods of British colonial administration to contemporary issues."
        : "Kolekcija prati istoriju od najranijih perioda britanske kolonijalne uprave do savremenih izdanja.",
    },
    {
      question: isEnglish
        ? "Whose underwater film was used to create the original postage stamps?"
        : "Čiji podvodni film je poslužio za nastanak originalnih poštanskih maraka?",
      options: isEnglish
        ? ["Dušan Juvanin", "Biljana Dimkić Krčmar", "Peđa Miletić"]
        : ["Dušan Juvanin", "Biljana Dimkić Krčmar", "Peđa Miletić"],
      correct: 2,
      explanation: isEnglish
        ? "Frames from an underwater film by producer and cameraman Peđa Miletić were used to create the original stamps."
        : "Frejmovi podvodnog filma producenta i snimatelja Peđe Miletića iskorišćeni su za nastanak originalnih maraka.",
    },
    {
      question: isEnglish
        ? "When were the two stamps created from underwater film frames first issued?"
        : "Kada su prvi put objavljene dve marke nastale od frejmova podvodnog filma?",
      options: isEnglish
        ? ["9 May 2024", "4 December 2026", "15 January 2025"]
        : ["9. maja 2024. godine", "4. decembra 2026. godine", "15. januara 2025. godine"],
      correct: 0,
      explanation: isEnglish
        ? "The two stamps were first issued on 9 May 2024."
        : "Dve marke prvi put su objavljene 9. maja 2024. godine.",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const closePhoto = () => setSelectedPhoto(null);

  const moveGallery = (direction: number) => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({
        left: direction * galleryRef.current.clientWidth * 0.75,
        behavior: "smooth",
      });
    }
  };

  const showPrevious = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length);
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
    <main className="min-h-screen bg-[#f5f2eb] text-[#172b38]">
      <section className="relative flex min-h-[580px] items-center justify-center overflow-hidden bg-[#101e28] px-6 py-24 text-center text-white md:min-h-[700px]">
        <Image
          src="/images/postanske-marke-malte/istorijska-zbirka.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#101e28]/75" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#d5ad69]">
            MUSEION · Narodni muzej Zrenjanin
          </p>
          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-white/70">
            {isEnglish ? "Current exhibition · December 2026" : "Aktuelna izložba · decembar 2026."}
          </p>
          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            {isEnglish ? "Postage stamps of Malta" : "Poštanske marke Malte"}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            {isEnglish ? "From the collection of Dušan Juvanin" : "Iz zbirke Dušana Juvanina"}
          </p>
          <div className="mx-auto mt-9 h-px w-20 bg-[#d5ad69]" />
          <p className="mt-6 text-sm tracking-wide text-white/70">
            {isEnglish ? "Small Salon · National Museum of Zrenjanin" : "Mali salon · Narodni muzej Zrenjanin"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
              {isEnglish ? "About the exhibition" : "O izložbi"}
            </p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">
              {isEnglish ? "The history of Malta through postage stamps" : "Istorija Malte kroz poštanske marke"}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-[#64717a]">
              <p>
                {isEnglish
                  ? "Through a rich philatelic collection, visitors can discover the history of postal services in Malta, from the earliest periods of British colonial administration to contemporary issues, with special attention to stamps issued by the Sovereign Military Order of Malta."
                  : "Kroz bogatu filatelističku kolekciju, publici će biti prikazana istorija poštanskog saobraćaja na Malti, prateći najranije periode britanske kolonijalne uprave, pa sve do savremenih izdanja, sa posebnim osvrtom na poštanske marke koje izdaje Suvereni malteški vojni red."}
              </p>
              <p>
                {isEnglish
                  ? "The exhibition is accompanied by a catalogue created through the collaboration of curator Biljana Dimkić Krčmar and collector Dušan Juvanin."
                  : "Izložbu prati katalog na kom su zajedno radili kustoskinja Biljana Dimkić Krčmar i kolekcionar Dušan Juvanin."}
              </p>
              <p>
                {isEnglish
                  ? "The exhibition was created by Biljana Dimkić Krčmar, curator at the National Museum of Zrenjanin. It is organised by the National Museum of Zrenjanin and Lux Banatica."
                  : "Autorka izložbe je kustoskinja zrenjaninskog muzeja Biljana Dimkić Krčmar, a organizatori su Narodni muzej Zrenjanin i Lux Banatica."}
              </p>
            </div>
          </div>
          <aside className="h-fit border border-[#d8cdbb] bg-white/70 p-7">
            <p className="text-xs uppercase tracking-[0.25em] text-[#b18a4d]">
              {isEnglish ? "Exhibition information" : "Informacije o izložbi"}
            </p>
            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="text-[#9b896e]">{isEnglish ? "Opening" : "Otvaranje"}</p>
                <p className="mt-1 font-medium">{isEnglish ? "4 December 2026 · 7 PM" : "4. decembar 2026. · 19.00"}</p>
              </div>
              <div>
                <p className="text-[#9b896e]">{isEnglish ? "Venue" : "Mesto"}</p>
                <p className="mt-1 font-medium">{isEnglish ? "Small Salon, National Museum of Zrenjanin" : "Mali salon Narodnog muzeja Zrenjanin"}</p>
              </div>
              <div>
                <p className="text-[#9b896e]">{isEnglish ? "Duration" : "Trajanje"}</p>
                <p className="mt-1 font-medium">{isEnglish ? "Until the second half of January 2027" : "Do druge polovine januara 2027."}</p>
              </div>
              <div>
                <p className="text-[#9b896e]">{isEnglish ? "Author" : "Autorka"}</p>
                <p className="mt-1 font-medium">Biljana Dimkić Krčmar</p>
              </div>
              <div>
                <p className="text-[#9b896e]">{isEnglish ? "Collection" : "Kolekcija"}</p>
                <p className="mt-1 font-medium">Dušan Juvanin</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#101e28] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
                {isEnglish ? "Exhibition photographs" : "Fotografije izložbe"}
              </p>
              <h2 className="mt-4 font-serif text-3xl md:text-5xl">
                {isEnglish ? "Stories in miniature" : "Priče u malom formatu"}
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/65">
                {isEnglish
                  ? "Each stamp represents a part of a rich philatelic collection illustrating the history of postal services in Malta."
                  : "Svaka marka predstavlja deo bogate filatelističke kolekcije koja prikazuje istoriju poštanskog saobraćaja na Malti."}
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => moveGallery(-1)} aria-label={isEnglish ? "Previous photographs" : "Prethodne fotografije"} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5ad69]/60 text-xl transition hover:bg-[#d5ad69] hover:text-[#101e28]">←</button>
              <button type="button" onClick={() => moveGallery(1)} aria-label={isEnglish ? "Next photographs" : "Sledeće fotografije"} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5ad69]/60 text-xl transition hover:bg-[#d5ad69] hover:text-[#101e28]">→</button>
            </div>
          </div>
          <div ref={galleryRef} className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5" style={{ scrollbarWidth: "none" }}>
            {photos.map((photo, index) => (
              <article key={photo.src} className="w-[85%] flex-none snap-center overflow-hidden bg-[#263e4e] sm:w-[65%] md:w-[48%] lg:w-[40%]">
                <button type="button" onClick={() => setSelectedPhoto(index)} className="block w-full text-left" aria-label={isEnglish ? `View photograph ${index + 1}` : `Uvećaj fotografiju ${index + 1}`}>
                  <Image src={photo.src} alt={photo.title} width={1200} height={800} sizes="(max-width: 768px) 85vw, 40vw" className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" />
                </button>
                <div className="p-5">
                  <p className="text-sm leading-7 text-white/65">{photo.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-xs tracking-widest text-white/40">
            {isEnglish ? "SWIPE TO EXPLORE" : "PREVUCITE ZA PREGLED FOTOGRAFIJA"}
          </p>
        </div>
      </section>

      <section className="bg-[#eae3d7] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
            {isEnglish ? "Dedicated to Peđa Miletić" : "Posvećeno Peđi Miletiću"}
          </p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">
            {isEnglish ? "In memory of Peđa Miletić" : "U znak sećanja na Peđu Miletića"}
          </h2>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-[#64717a]">
            <p>
              {isEnglish
                ? 'The exhibition "Postage Stamps of Malta – From the Collection of Dušan Juvanin" is dedicated to producer and cameraman Peđa Miletić, a Zrenjanin native who lived and worked in Malta.'
                : "Izložba „Poštanske marke Malte – iz zbirke Dušana Juvanina“ posvećena je producentu i snimatelju Peđi Miletiću, prerano preminulom Zrenjanincu koji je živeo i radio na Malti."}
            </p>
            <p>
              {isEnglish
                ? "Peđa Miletić (1977–2025) was a producer, cameraman and owner of the Monolith production company in Malta. His film and television credits include Rose Island (2020), Cagefighter (2021), Starfish (2023) and Blood on the Crown (2021), a historical film about the Sette Giugno events, recognised at the Malta Film Awards."
                : "Peđa Miletić (1977–2025) bio je producent, snimatelj i vlasnik produkcijske kuće Monolith na Malti. Među filmskim i televizijskim naslovima na kojima je radio nalaze se Rose Island (2020), Cagefighter (2021), Starfish (2023) i Blood on the Crown (2021), istorijski film o događajima Sette Giugno, nagrađen na Malta Film Awards."}
            </p>
            <p>
              {isEnglish
                ? "He also worked on underwater filming and documentary films, including projects with Alan Deidun and MIA Fondation. It was his underwater film whose frames were used for the postage stamps."
                : "Takođe je radio podvodna snimanja i dokumentarne filmove, uključujući projekte sa Alanom Deidunom i MIA Fondation. Upravo je podvodni film čiji su frejmovi iskorišćeni za poštanske marke."}
            </p>
            <p>
              {isEnglish
                ? "The two stamps were first issued on 9 May 2024."
                : "Dve marke prvi put su objavljene 9. maja 2024. godine."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f1e9] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
            {isEnglish ? "About the collector" : "O kolekcionaru"}
          </p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">
            Dušan Juvanin
          </h2>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-[#64717a]">
            <p>
              {isEnglish
                ? "Collector Dušan Juvanin is a native of Zrenjanin who has been collecting postcards of Zrenjanin from different periods since childhood, as well as badges connected with the city's history and its important industrial companies."
                : "Kolekcionar Dušan Juvanin je Zrenjaninac koji od detinjstva sakuplja razglednice Zrenjanina iz različitih perioda, zatim značke vezane kako za istoriju grada, tako i za značajna privredna preduzeća u istom."}
            </p>
            <p>
              {isEnglish
                ? "He also collects local periodicals and is engaged in philately."
                : "Uporedo sakuplja i lokalnu periodiku i bavi se filatelijom."}
            </p>
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <section className="bg-[#f5f1e9] px-6 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,145,85,0.12),transparent_65%)]" />

        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9b7440]">
              {isEnglish ? "Test your knowledge" : "Testirajte svoje znanje"}
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              {isEnglish ? "How well do you know Malta?" : "Koliko poznajete Maltu?"}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#59666b]">
              {isEnglish
                ? 'Answer five questions and see how much you remember about the "Postage Stamps of Malta" exhibition.'
                : "Odgovorite na pet pitanja i proverite koliko ste zapamtili o izložbi „Poštanske marke Malte“."}
            </p>
          </div>

          <div className="border border-[#d8cdbb] bg-white/80 p-6 shadow-sm md:p-10">
            {!quizFinished ? (
              <>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9b7440]">
                    {isEnglish ? "Question" : "Pitanje"} {currentQuestion + 1}{" "}
                    {isEnglish ? "of" : "od"} {quizQuestions.length}
                  </p>

                  <p className="text-sm text-[#59666b]">
                    {isEnglish ? "Score" : "Rezultat"}: {score}/{quizQuestions.length}
                  </p>
                </div>

                <div className="mb-8 h-1 w-full bg-[#d8d2c7]">
                  <div
                    className="h-1 bg-[#b99a68] transition-all duration-500"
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
                    const isCorrect = index === currentQuizQuestion.correct;
                    const isSelected = selectedAnswer === index;

                    let answerStyle =
                      "border-[#b99a68]/20 bg-[#f5f2eb] hover:border-[#b99a68] hover:bg-[#e8e1d4]";

                    if (selectedAnswer !== null && isCorrect) {
                      answerStyle =
                        "border-emerald-700 bg-emerald-50 text-emerald-800";
                    } else if (isSelected && !isCorrect) {
                      answerStyle =
                        "border-red-700 bg-red-50 text-red-800";
                    } else if (selectedAnswer !== null) {
                      answerStyle =
                        "border-[#b99a68]/10 bg-[#f5f2eb] opacity-50";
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
                        ? "border-emerald-700/40 bg-emerald-50"
                        : "border-red-700/40 bg-red-50"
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
                        ? isEnglish
                          ? "Correct answer!"
                          : "Tačan odgovor!"
                        : isEnglish
                          ? "Not quite. Try again next time!"
                          : "Nije tačno. Pokušajte sledeći put!"}
                    </p>

                    <p className="mt-2 text-sm leading-7 text-[#46545b]">
                      {currentQuizQuestion.explanation}
                    </p>
                  </div>
                )}

                {selectedAnswer !== null && (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="mt-8 w-full bg-[#b99a68] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b1420] transition hover:bg-[#d2bd98]"
                  >
                    {currentQuestion === quizQuestions.length - 1
                      ? isEnglish
                        ? "Show results"
                        : "Prikaži rezultat"
                      : isEnglish
                        ? "Next question →"
                        : "Sledeće pitanje →"}
                  </button>
                )}
              </>
            ) : (
              <div className="py-8 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-[#9b7440]">
                  {isEnglish ? "Quiz completed" : "Kraj kviza"}
                </p>

                <h3 className="mt-6 font-serif text-5xl text-[#9b7440] md:text-7xl">
                  {score} / {quizQuestions.length}
                </h3>

                <p className="mt-5 font-serif text-2xl">
                  {score === 5
                    ? isEnglish
                      ? "Perfect!"
                      : "Savršeno!"
                    : score >= 3
                      ? isEnglish
                        ? "Excellent result!"
                        : "Odličan rezultat!"
                      : score >= 1
                        ? isEnglish
                          ? "A good start!"
                          : "Dobar početak!"
                        : isEnglish
                          ? "Time to explore the exhibition again!"
                          : "Vreme je za novo upoznavanje izložbe!"}
                </p>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#59666b]">
                  {score === 5
                    ? isEnglish
                      ? "You have shown excellent knowledge of the exhibition and the story of Maltese postage stamps."
                      : "Pokazali ste odlično poznavanje izložbe i priče o poštanskim markama Malte."
                    : isEnglish
                      ? "Thank you for taking part! You can try again and see how much you have learned about the exhibition."
                      : "Hvala što ste učestvovali! Možete ponovo pokušati i proveriti koliko ste naučili o izložbi."}
                </p>

                <button
                  type="button"
                  onClick={restartQuiz}
                  className="mt-10 border border-[#b99a68] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7440] transition hover:bg-[#b99a68] hover:text-[#0b1420]"
                >
                  {isEnglish ? "Try again ↻" : "Pokušaj ponovo ↻"}
                </button>
              </div>
            )}
          </div>

          <p className="mt-6 text-center text-xs tracking-wide text-[#718087]">
            {isEnglish
              ? "You can take the quiz as many times as you like."
              : "Kviz možete rešavati neograničen broj puta."}
          </p>
        </div>
      </section>

      <footer className="border-t border-[#b99a68]/20 px-6 py-10 text-center">
        <p className="font-serif text-2xl tracking-[0.08em] text-[#9b7440]">
          {isEnglish ? "Postage Stamps of Malta" : "Poštanske marke Malte"}
        </p>

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#718087]">
          {isEnglish
            ? "Digital exhibitions · National Museum of Zrenjanin"
            : "Digitalne izložbe · Narodni muzej Zrenjanin"}
        </p>
      </footer>

      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a22]/95 p-4 md:p-10"
          onClick={closePhoto}
          role="dialog"
          aria-modal="true"
          aria-label={isEnglish ? "Enlarged photograph" : "Uvećana fotografija"}
        >
          <button
            type="button"
            onClick={closePhoto}
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#b99a68] hover:text-[#9b7440]"
            aria-label={isEnglish ? "Close photograph" : "Zatvori fotografiju"}
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#b99a68] hover:text-[#9b7440] md:left-8"
            aria-label={isEnglish ? "Previous photograph" : "Prethodna fotografija"}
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
              {photos[selectedPhoto].title && (
                <h3 className="font-serif text-xl text-white md:text-2xl">
                  {photos[selectedPhoto].title}
                </h3>
              )}
              <p className="mt-2 text-sm text-[#9b7440]">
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
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-3xl text-white transition hover:border-[#b99a68] hover:text-[#9b7440] md:right-8"
            aria-label={isEnglish ? "Next photograph" : "Sledeća fotografija"}
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
