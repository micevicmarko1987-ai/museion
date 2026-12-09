
"use client";

import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const photographs = [
  "/nota/parfemi.webp",
  "/nota/aparatura.webp",
  "/nota/arhiva.webp",
  "/nota/biljke.webp",
];

export default function NotaPricaOMirisuPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const galleryRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const [quizQuestion, setQuizQuestion] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const quizQuestions = isEnglish
    ? [
        {
          question: "Who are the authors of the exhibition “Nota – a story of scent”?",
          options: [
            { value: "A", label: "Jelena Manojlović and Ivana Arađan" },
            { value: "B", label: "Zoran Lević and Ivan Stanić" },
            { value: "C", label: "Jelena Manojlović, Zoran Lević and Ivan Stanić" },
            { value: "D", label: "Jelena Manojlović and Zoran Lević" },
          ],
          correct: "C",
          explanation: "The exhibition authors are Jelena Manojlović, Zoran Lević and Ivan Stanić.",
        },
        {
          question: "Which fields does the exhibition connect when presenting the phenomenon of scent?",
          options: [
            { value: "A", label: "Architecture, construction and transport" },
            { value: "B", label: "Mathematics, astronomy and geology" },
            { value: "C", label: "Music, theatre and dance" },
            { value: "D", label: "Science, biology, psychology, history and culture" },
          ],
          correct: "D",
          explanation: "The exhibition explores scent through science, biology, psychology, history, culture and other fields.",
        },
        {
          question: "Which historical artefacts are mentioned in the exhibition announcement?",
          options: [
            { value: "A", label: "Medieval coins from Banat" },
            { value: "B", label: "Roman perfume bottles from Viminacium" },
            { value: "C", label: "Ancient weapons from Sirmium" },
            { value: "D", label: "Ceramic vessels from the Neolithic period" },
          ],
          correct: "B",
          explanation: "The exhibition includes Roman bottles from Viminacium.",
        },
        {
          question: "The exhibition is open to visitors until 15 January 2027.",
          options: [
            { value: "true", label: "True" },
            { value: "false", label: "False" },
          ],
          correct: "true",
          explanation: "The exhibition runs until 15 January 2027.",
        },
        {
          question: "The exhibition was created in cooperation between the Museum of Science and Technology and the Museum of the History of Pharmacy.",
          options: [
            { value: "true", label: "True" },
            { value: "false", label: "False" },
          ],
          correct: "true",
          explanation: "The two institutions organized the exhibition in cooperation.",
        },
      ]
    : [
        {
          question: "Ko su autori izložbe „Nota – priča o mirisu“?",
          options: [
            { value: "A", label: "Jelena Manojlović i Ivana Arađan" },
            { value: "B", label: "Zoran Lević i Ivan Stanić" },
            { value: "C", label: "Jelena Manojlović, Zoran Lević i Ivan Stanić" },
            { value: "D", label: "Jelena Manojlović i Zoran Lević" },
          ],
          correct: "C",
          explanation: "Autori izložbe su Jelena Manojlović, Zoran Lević i Ivan Stanić.",
        },
        {
          question: "Koje oblasti, između ostalih, izložba povezuje u predstavljanju fenomena mirisa?",
          options: [
            { value: "A", label: "Arhitekturu, građevinarstvo i saobraćaj" },
            { value: "B", label: "Matematiku, astronomiju i geologiju" },
            { value: "C", label: "Muziku, pozorište i ples" },
            { value: "D", label: "Nauku, biologiju, psihologiju, istoriju i kulturu" },
          ],
          correct: "D",
          explanation: "Izložba istražuje miris kroz nauku, biologiju, psihologiju, istoriju, kulturu i druge oblasti.",
        },
        {
          question: "Koji istorijski artefakti su pomenuti u najavi izložbe?",
          options: [
            { value: "A", label: "Srednjovekovni novac iz Banata" },
            { value: "B", label: "Rimske bočice iz Viminacijuma" },
            { value: "C", label: "Antičko oružje iz Sirmijuma" },
            { value: "D", label: "Keramičke posude iz neolita" },
          ],
          correct: "B",
          explanation: "U najavi izložbe pomenute su rimske bočice iz Viminacijuma.",
        },
        {
          question: "Izložba je za posetioce Narodnog muzeja Zrenjanin dostupna do 15. januara 2027. godine.",
          options: [
            { value: "true", label: "Tačno" },
            { value: "false", label: "Netačno" },
          ],
          correct: "true",
          explanation: "Izložba traje do 15. januara 2027. godine.",
        },
        {
          question: "Izložba je nastala u saradnji Muzeja nauke i tehnike i Muzeja za istoriju farmacije.",
          options: [
            { value: "true", label: "Tačno" },
            { value: "false", label: "Netačno" },
          ],
          correct: "true",
          explanation: "Izložbu su organizovali Muzej nauke i tehnike i Muzej za istoriju farmacije u saradnji.",
        },
      ];

  const submitQuizAnswer = (value: string) => {
    if (quizAnswer !== null) return;
    setQuizAnswer(value);
    if (value === quizQuestions[quizQuestion].correct) {
      setQuizScore((score) => score + 1);
    }
  };

  const nextQuizQuestion = () => {
    if (quizQuestion === quizQuestions.length - 1) {
      setQuizFinished(true);
    } else {
      setQuizQuestion((question) => question + 1);
      setQuizAnswer(null);
    }
  };

  const restartQuiz = () => {
    setQuizQuestion(0);
    setQuizAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const moveGallery = (direction: number) => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({
        left: direction * galleryRef.current.clientWidth * 0.75,
        behavior: "smooth",
      });
    }
  };

  const changeImage = (direction: number) => {
    if (selectedImage === null) return;

    setSelectedImage(
      (selectedImage + direction + photographs.length) %
        photographs.length
    );
  };

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#172b38]">
      {/* HERO */}
      <section className="relative flex min-h-[580px] items-center justify-center overflow-hidden bg-[#101e28] px-6 py-24 text-center text-white md:min-h-[700px]">
        <img
          src="/nota/parfemi.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#101e28]/75" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#d5ad69]">
            MUSEION · Narodni muzej Zrenjanin
          </p>

          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-white/70">
            {isEnglish
              ? "Exhibition · October 2026"
              : "Izložba · oktobar 2026."}
          </p>

          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            {isEnglish
              ? "Nota – a story of scent"
              : "Nota – priča o mirisu"}
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            {isEnglish
              ? "An exhibition exploring the fascinating world of scents through science, history, technology and culture."
              : "Izložba koja istražuje fascinantan svet mirisa kroz nauku, istoriju, tehnologiju i kulturu."}
          </p>

          <div className="mx-auto mt-9 h-px w-20 bg-[#d5ad69]" />

          <p className="mt-6 text-sm tracking-wide text-white/70">
            {isEnglish
              ? "National Museum of Zrenjanin · Salon"
              : "Narodni muzej Zrenjanin · Salon"}
          </p>
        </div>
      </section>

      {/* EXHIBITION DETAILS */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
              {isEnglish ? "About the exhibition" : "O izložbi"}
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-4xl">
              {isEnglish
                ? "The fascinating world of scents"
                : "Fascinantni svet mirisa"}
            </h2>

            <p className="mt-6 text-base leading-8 text-[#64717a]">
              {isEnglish
                ? "The exhibition presents scent as a complex phenomenon through science, technology, biology, psychology, history, anthropology, ethnology, linguistics, aesthetics and culture. Special attention is given to domestic perfume, eau de toilette and cologne producers."
                : "Složeni fenomen mirisa na izložbi je obrađen sa aspekta nauke, tehnologije, biologije, psihologije, istorije, antropologije, etnologije, lingvistike, estetike i kulture. Poseban akcenat stavljen je na domaće proizvođače parfema, toaletnih i kolonjskih voda."}
            </p>

            <p className="mt-5 text-base leading-8 text-[#64717a]">
              {isEnglish
                ? "Visitors can discover aromatic plants and animals, historical perfume bottles, production and distillation equipment, advertisements and stories about producers from our region."
                : "Posetioci mogu da upoznaju najznačajnije biljke i životinje korišćene za proizvodnju mirisa, istorijske bočice, aparature za proizvodnju i destilaciju, reklame i priče o proizvođačima sa naših prostora."}
            </p>
          </div>

          <aside className="h-fit border border-[#d8cdbb] bg-white/70 p-7">
            <p className="text-xs uppercase tracking-[0.25em] text-[#b18a4d]">
              {isEnglish ? "Exhibition information" : "Informacije o izložbi"}
            </p>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="text-[#9b896e]">
                  {isEnglish ? "Opening" : "Otvaranje"}
                </p>
                <p className="mt-1 font-medium">
                  22. oktobar 2026. · 19.00
                </p>
              </div>

              <div>
                <p className="text-[#9b896e]">
                  {isEnglish ? "Venue" : "Mesto"}
                </p>
                <p className="mt-1 font-medium">
                  {isEnglish
                    ? "Salon, National Museum of Zrenjanin"
                    : "Salon Narodnog muzeja Zrenjanin"}
                </p>
              </div>

              <div>
                <p className="text-[#9b896e]">
                  {isEnglish ? "On view until" : "Trajanje izložbe"}
                </p>
                <p className="mt-1 font-medium">
                  15. januar 2027.
                </p>
              </div>

              <div>
                <p className="text-[#9b896e]">
                  {isEnglish ? "Authors" : "Autori"}
                </p>
                <p className="mt-1 font-medium leading-6">
                  Jelena Manojlović
                  <br />
                  Zoran Lević
                  <br />
                  Ivan Stanić
                </p>
              </div>

              <div>
                <p className="text-[#9b896e]">
                  {isEnglish ? "Museum coordinator" : "Nadležna u muzeju"}
                </p>
                <p className="mt-1 font-medium">
                  Ivana Arađan
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="bg-[#101e28] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
                {isEnglish ? "Exhibition photographs" : "Fotografije izložbe"}
              </p>

              <h2 className="mt-4 font-serif text-3xl md:text-5xl">
                {isEnglish ? "The world of scent" : "Svet mirisa"}
              </h2>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => moveGallery(-1)}
                aria-label={isEnglish ? "Previous photographs" : "Prethodne fotografije"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5ad69]/60 text-xl transition hover:bg-[#d5ad69] hover:text-[#101e28]"
              >
                ←
              </button>

              <button
                onClick={() => moveGallery(1)}
                aria-label={isEnglish ? "Next photographs" : "Sledeće fotografije"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5ad69]/60 text-xl transition hover:bg-[#d5ad69] hover:text-[#101e28]"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5"
            style={{ scrollbarWidth: "none" }}
          >
            {photographs.map((photo, index) => (
              <button
                key={photo}
                type="button"
                onClick={() => setSelectedImage(index)}
                className="w-[85%] flex-none snap-center overflow-hidden bg-[#263e4e] text-left sm:w-[65%] md:w-[48%] lg:w-[40%]"
                aria-label={
                  isEnglish
                    ? `View photograph ${index + 1}`
                    : `Uvećaj fotografiju ${index + 1}`
                }
              >
                <img
                  src={photo}
                  alt={
                    isEnglish
                      ? "Photograph from the Nota exhibition"
                      : "Fotografija izložbe Nota – priča o mirisu"
                  }
                  className="aspect-[4/3] h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <p className="mt-4 text-center text-xs tracking-widest text-white/40">
            {isEnglish
              ? "SWIPE TO EXPLORE"
              : "PREVUCITE ZA PREGLED FOTOGRAFIJA"}
          </p>
        </div>
      </section>

      {/* ABOUT SCENT */}
      <section className="bg-[#eae3d7] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
            {isEnglish ? "Discover the phenomenon" : "Upoznajte fenomen"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-5xl">
            {isEnglish ? "About scent" : "O mirisu"}
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <p className="leading-8 text-[#64717a]">
              {isEnglish
                ? "Deeply rooted in the evolution of life, scent is one of the oldest forms of human perception. In the early stages of civilization, smells helped people survive. Today, scent remains a complex phenomenon connecting biological, psychological, cultural and social experiences."
                : "Duboko ukorenjen u evoluciji života, miris je jedan od najstarijih oblika ljudske percepcije. U ranim fazama razvoja ljudske civilizacije mirisi su pomagali ljudima u preživljavanju. Danas miris predstavlja složen fenomen koji povezuje biološke, psihološke, kulturološke i društvene aspekte."}
            </p>

            <p className="leading-8 text-[#64717a]">
              {isEnglish
                ? "Scents can influence emotions, memories and instincts. Their ability to awaken long-forgotten memories makes them a unique part of the relationship between people and their surroundings."
                : "Mirisi mogu uticati na emocije, sećanja i instinkte. Njihova sposobnost da probude davno zaboravljene uspomene čini ih jedinstvenim delom odnosa između čoveka i njegovog okruženja."}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: isEnglish ? "Science" : "Nauka",
                description: isEnglish
                  ? "The biology and chemistry of scent perception."
                  : "Biologija i hemija čula mirisa.",
              },
              {
                title: isEnglish ? "History" : "Istorija",
                description: isEnglish
                  ? "Perfume bottles, producers and traditions."
                  : "Bočice parfema, proizvođači i tradicija.",
              },
              {
                title: isEnglish ? "Culture" : "Kultura",
                description: isEnglish
                  ? "Scent as identity, memory and communication."
                  : "Miris kao identitet, sećanje i komunikacija.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-t border-[#c5b69e] pt-5"
              >
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#64717a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUIZ */}
      <section className="bg-[#f5f1e9] px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
              {isEnglish ? "Test your knowledge" : "Proverite svoje znanje"}
            </p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">
              {isEnglish ? "How well do you know the world of scent?" : "Koliko poznajete svet mirisa?"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#64717a]">
              {isEnglish
                ? "Answer five questions and discover how much you have learned about the exhibition."
                : "Odgovorite na pet pitanja i proverite koliko ste saznali o izložbi."}
            </p>
          </div>

          <div className="border border-[#d8cdbb] bg-white/80 p-6 shadow-sm md:p-10">
            {!quizFinished ? (
              <>
                <div className="mb-7 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#9b896e]">
                    {isEnglish ? `Question ${quizQuestion + 1} of ${quizQuestions.length}` : `Pitanje ${quizQuestion + 1} od ${quizQuestions.length}`}
                  </span>
                  <span className="text-xs text-[#9b896e]">
                    {Math.round(((quizQuestion + 1) / quizQuestions.length) * 100)}%
                  </span>
                </div>

                <div className="mb-7 h-1.5 overflow-hidden rounded-full bg-[#eae3d7]">
                  <div
                    className="h-full bg-[#b18a4d] transition-all duration-300"
                    style={{ width: `${((quizQuestion + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                <h3 className="font-serif text-2xl leading-snug md:text-3xl">
                  {quizQuestions[quizQuestion].question}
                </h3>

                <div className="mt-8 grid gap-3">
                  {quizQuestions[quizQuestion].options.map((option) => {
                    const isSelected = quizAnswer === option.value;
                    const isCorrect = quizQuestions[quizQuestion].correct === option.value;
                    let optionStyle = "border-[#d8cdbb] bg-white hover:border-[#b18a4d] hover:bg-[#faf7f1]";

                    if (quizAnswer !== null && isCorrect) {
                      optionStyle = "border-emerald-700 bg-emerald-50 text-emerald-900";
                    } else if (isSelected && !isCorrect) {
                      optionStyle = "border-red-700 bg-red-50 text-red-900";
                    }

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => submitQuizAnswer(option.value)}
                        disabled={quizAnswer !== null}
                        className={`flex w-full items-start gap-4 border p-4 text-left transition ${optionStyle} disabled:cursor-default`}
                      >
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-current/30 text-sm font-semibold">
                          {option.value === "true" ? "T" : option.value === "false" ? "N" : option.value}
                        </span>
                        <span className="pt-1 text-sm leading-6">{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {quizAnswer !== null && (
                  <div className="mt-6 border-l-2 border-[#b18a4d] bg-[#f5f1e9] p-4">
                    <p className="text-sm leading-7 text-[#52616b]">
                      {quizQuestions[quizQuestion].explanation}
                    </p>
                  </div>
                )}

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={nextQuizQuestion}
                    disabled={quizAnswer === null}
                    className="bg-[#172b38] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#b18a4d] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {quizQuestion === quizQuestions.length - 1
                      ? isEnglish ? "See results" : "Prikaži rezultat"
                      : isEnglish ? "Next question" : "Sledeće pitanje"}
                  </button>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
                  {isEnglish ? "Your result" : "Vaš rezultat"}
                </p>
                <p className="mt-5 font-serif text-6xl text-[#172b38]">
                  {quizScore}/{quizQuestions.length}
                </p>
                <h3 className="mt-5 font-serif text-2xl">
                  {quizScore === quizQuestions.length
                    ? isEnglish ? "Excellent!" : "Odlično!"
                    : quizScore >= 3
                      ? isEnglish ? "Well done!" : "Bravo!"
                      : isEnglish ? "Thank you for participating!" : "Hvala na učešću!"}
                </h3>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64717a]">
                  {isEnglish
                    ? `You answered ${quizScore} out of ${quizQuestions.length} questions correctly.`
                    : `Tačno ste odgovorili na ${quizScore} od ukupno ${quizQuestions.length} pitanja.`}
                </p>
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="mt-8 bg-[#172b38] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#b18a4d]"
                >
                  {isEnglish ? "Try again" : "Pokušajte ponovo"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTRIBUTORS */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#b18a4d]">
          {isEnglish ? "Organizers and partners" : "Organizatori i podrška"}
        </p>

        <h2 className="mt-4 font-serif text-3xl md:text-4xl">
          {isEnglish ? "A collaborative exhibition" : "Zajednička muzejska priča"}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-[#64717a]">
          {isEnglish
            ? "The exhibition was organized by the Museum of Science and Technology in cooperation with the Museum of the History of Pharmacy, Faculty of Pharmacy, University of Belgrade."
            : "Muzej nauke i tehnike u saradnji sa Muzejom za istoriju farmacije Farmaceutskog fakulteta Univerziteta u Beogradu priredio je ovu izložbu."}
        </p>

        <p className="mx-auto mt-5 max-w-3xl leading-8 text-[#64717a]">
          {isEnglish
            ? "The exhibition features objects from museums, institutions and private collections."
            : "Na izložbi su predstavljeni predmeti iz Muzeja nauke i tehnike, Muzeja za istoriju farmacije, Narodnog muzeja u Požarevcu, Parfimerije Sava, Instituta za sudsku medicinu Univerziteta u Beogradu i privatnih kolekcija."}
        </p>
      </section>

      {/* FOOTER */}
      <section className="bg-[#101e28] px-6 py-12 text-center text-white">
        <p className="font-serif text-2xl">
          Nota – priča o mirisu
        </p>

        <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/50">
          MUSEION · Narodni muzej Zrenjanin
        </p>
      </section>

      {/* FULLSCREEN PHOTO VIEWER */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-2xl text-white hover:bg-white/20"
            aria-label={isEnglish ? "Close" : "Zatvori"}
          >
            ×
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation();
              changeImage(-1);
            }}
            className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/25 md:left-8"
            aria-label={isEnglish ? "Previous photo" : "Prethodna fotografija"}
          >
            ‹
          </button>

          <img
            src={photographs[selectedImage]}
            alt={
              isEnglish
                ? "Exhibition photograph"
                : "Fotografija izložbe"
            }
            className="max-h-[85vh] max-w-[85vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            onClick={(event) => {
              event.stopPropagation();
              changeImage(1);
            }}
            className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/25 md:right-8"
            aria-label={isEnglish ? "Next photo" : "Sledeća fotografija"}
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
