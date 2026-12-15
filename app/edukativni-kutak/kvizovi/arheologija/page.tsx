
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../../context/LanguageContext";

export default function ArchaeologyQuizPage() {
  const { language } = useLanguage();
  const en = language === "en";

  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      question: en
        ? "Approximately how many exhibits does the Archaeology Department hold?"
        : "Koliko eksponata približno poseduje Arheološko odeljenje?",
      options: [
        { id: "a", text: en ? "5,000" : "5.000" },
        { id: "b", text: en ? "9,500" : "9.500" },
        { id: "c", text: en ? "13,500" : "13.500" },
        { id: "d", text: en ? "18,000" : "18.000" },
      ],
      correct: "c",
      explanation: en
        ? "The Archaeology Department holds approximately 13,500 exhibits in its collection."
        : "Arheološko odeljenje u svojoj zbirci poseduje oko 13.500 eksponata.",
    },
    {
      question: en
        ? "Into which two collections is the Archaeology Department divided?"
        : "Na koje dve zbirke je podeljeno Arheološko odeljenje?",
      options: [
        { id: "a", text: en ? "Roman and medieval" : "Rimsku i srednjovekovnu" },
        { id: "b", text: en ? "Prehistoric and medieval" : "Praistorijsku i srednjovekovnu" },
        { id: "c", text: en ? "Ancient and numismatic" : "Antičku i numizmatičku" },
        { id: "d", text: en ? "Bronze Age and Iron Age" : "Bronzanodobnu i gvozdenodobnu" },
      ],
      correct: "b",
      explanation: en
        ? "The department consists of two collections: the prehistoric collection and the medieval collection."
        : "Odeljenje čine dve zbirke: praistorijska i srednjovekovna.",
    },
    {
      question: en
        ? "What chronological period does the Archaeology Department's collection cover?"
        : "Koji hronološki period obuhvata fond Arheološkog odeljenja?",
      options: [
        { id: "a", text: en ? "From the Neolithic to the Roman period" : "Od neolita do rimskog perioda" },
        { id: "b", text: en ? "From the Bronze Age to the Middle Ages" : "Od bronzanog do srednjeg veka" },
        { id: "c", text: en ? "From prehistory to the Middle Ages" : "Od praistorije do srednjeg veka" },
        { id: "d", text: en ? "From antiquity to modern times" : "Od antike do savremenog doba" },
      ],
      correct: "c",
      explanation: en
        ? "The chronological scope of the collection extends from prehistory to the Middle Ages."
        : "Hronološki okvir fonda obuhvata razdoblje od praistorije do srednjeg veka.",
    },
    {
      question: en
        ? "Which of these methods was used to collect archaeological objects?"
        : "Koji od navedenih načina je korišćen za prikupljanje arheoloških predmeta?",
      options: [
        { id: "a", text: en ? "Systematic archaeological research" : "Sistematsko arheološko istraživanje" },
        { id: "b", text: en ? "Industrial production" : "Industrijska proizvodnja" },
        { id: "c", text: en ? "International auctions only" : "Isključivo međunarodne aukcije" },
        { id: "d", text: en ? "Private manufacturing" : "Privatna izrada predmeta" },
      ],
      correct: "a",
      explanation: en
        ? "Objects were collected through systematic archaeological research, among other methods."
        : "Predmeti su prikupljani sistematskim istraživanjem arheoloških lokaliteta, između ostalih načina.",
    },
    {
      question: en
        ? "What period does the Neolithic of the Middle Banat cover?"
        : "Koji vremenski period obuhvata neolit srednjeg Banata?",
      options: [
        { id: "a", text: en ? "From 8000 to 6000 BCE" : "Od 8000. do 6000. g. p. n. e." },
        { id: "b", text: en ? "From 6000 to 3500 BCE" : "Od 6000. do 3500. g. p. n. e." },
        { id: "c", text: en ? "From 3400 to 2200 BCE" : "Od 3400. do 2200. g. p. n. e." },
        { id: "d", text: en ? "From 2000 to 800 BCE" : "Od 2000. do 800. g. p. n. e." },
      ],
      correct: "b",
      explanation: en
        ? "The Neolithic of the Middle Banat covers the period from 6000 to 3500 BCE."
        : "Neolit srednjeg Banata obuhvata period od 6000. do 3500. godine pre nove ere.",
    },
    {
      question: en
        ? "Which cultural groups are associated with the Early Neolithic in the Middle Banat?"
        : "Koje kulturne grupe su obeležile stariji neolit srednjeg Banata?",
      options: [
        { id: "a", text: en ? "Vinča and Tisa" : "Vinčanska i potiska" },
        { id: "b", text: en ? "Sarmatian and Avar" : "Sarmatska i avarska" },
        { id: "c", text: en ? "Starčevo and Keres" : "Starčevačka i kereš" },
        { id: "d", text: en ? "Slavic and Hungarian" : "Slovenska i mađarska" },
      ],
      correct: "c",
      explanation: en
        ? "The Starčevo and Keres groups belong to the earlier Neolithic, while the Vinča and Tisa cultures are associated with the Middle and Late Neolithic."
        : "Starčevačka i kereš grupa pripadaju starijem neolitu, dok su vinčanska i potiska kultura karakteristične za srednji i pozni neolit.",
    },
    {
      question: en
        ? "What period does the Eneolithic cover according to the museum text?"
        : "Koji vremenski period obuhvata eneolit prema tekstu muzeja?",
      options: [
        { id: "a", text: en ? "3400–2200 BCE" : "3400–2200. g. p. n. e." },
        { id: "b", text: en ? "6000–3500 BCE" : "6000–3500. g. p. n. e." },
        { id: "c", text: en ? "2000–800 BCE" : "2000–800. g. p. n. e." },
        { id: "d", text: en ? "1000–500 BCE" : "1000–500. g. p. n. e." },
      ],
      correct: "a",
      explanation: en
        ? "The Eneolithic represents the transition from the Neolithic to the Metal Age and covers the period from 3400 to 2200 BCE."
        : "Eneolit predstavlja prelaz iz neolita u metalno doba i obuhvata period od 3400. do 2200. godine pre nove ere.",
    },
    {
      question: en
        ? "When did the formation of the Bronze Age culture begin in Vojvodina?"
        : "Kada počinje formiranje kulture bronzanog doba u Vojvodini?",
      options: [
        { id: "a", text: en ? "Around 3500 BCE" : "Oko 3500. g. p. n. e." },
        { id: "b", text: en ? "Around 2500 BCE" : "Oko 2500. g. p. n. e." },
        { id: "c", text: en ? "Around 2000 BCE" : "Oko 2000. g. p. n. e." },
        { id: "d", text: en ? "Around 800 BCE" : "Oko 800. g. p. n. e." },
      ],
      correct: "c",
      explanation: en
        ? "According to the museum text, the formation of Bronze Age culture in Vojvodina began around 2000 BCE and continued until the 8th century BCE."
        : "Prema tekstu muzeja, formiranje kulture bronzanog doba u Vojvodini počinje oko 2000. godine pre nove ere i traje do VIII veka pre nove ere.",
    },
    {
      question: en
        ? "What do the bronze objects from the hoards discovered in Sečanj illustrate?"
        : "Šta predstavljaju bronzani predmeti iz ostava pronađenih u Sečnju?",
      options: [
        { id: "a", text: en ? "The development of medieval trade" : "Razvoj srednjovekovne trgovine" },
        { id: "b", text: en ? "Cultural changes, turmoil and migrations" : "Kulturne promene, turbolencije i migracije" },
        { id: "c", text: en ? "The beginnings of agriculture" : "Početke zemljoradnje" },
        { id: "d", text: en ? "The construction of Roman settlements" : "Izgradnju rimskih naselja" },
      ],
      correct: "b",
      explanation: en
        ? "The bronze objects from the hoards found in Sečanj are presented as clear evidence of turmoil, cultural changes and migrations in the Middle Banat during the Late Bronze Age."
        : "Bronzani predmeti iz ostava pronađenih u Sečnju predstavljaju očigledan dokaz turbolencija, kulturnih promena i migracija u srednjem Banatu tokom kasnog bronzanog doba.",
    },
    {
      question: en
        ? "Which archaeological material is predominantly associated with the Mečka necropolis near Aradac?"
        : "Koji arheološki materijal je dominantno zastupljen na nekropoli Mečka kod Aradca?",
      options: [
        { id: "a", text: en ? "Sarmatian material" : "Sarmatski materijal" },
        { id: "b", text: en ? "Roman material" : "Rimski materijal" },
        { id: "c", text: en ? "Avar material" : "Avarski materijal" },
        { id: "d", text: en ? "Neolithic material" : "Neolitski materijal" },
      ],
      correct: "c",
      explanation: en
        ? "The museum text states that Avar material, dating from the 6th to the 8th century, was mainly found in grave contexts, with material from the Mečka necropolis near Aradac being dominant."
        : "Prema tekstu muzeja, avarski materijal iz VI–VIII veka pronađen je uglavnom u grobnim celinama, a dominantan je materijal sa nekropole Mečka kod Aradca.",
    },
  ];

  const question = questions[currentQuestion];
  const progress = started
    ? ((currentQuestion + (selectedAnswer ? 1 : 0)) / questions.length) * 100
    : 0;

  function chooseAnswer(id: string) {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(id);

    if (id === question.correct) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
  }

  function restartQuiz() {
    setStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  }

  const resultMessage =
    score >= 9
      ? en
        ? "Outstanding archaeological knowledge!"
        : "Izvanredno poznavanje arheologije!"
      : score >= 7
        ? en
          ? "Excellent work! You know a lot about the past."
          : "Odličan rezultat! Mnogo znaš o prošlosti."
        : score >= 5
          ? en
            ? "Well done! Keep exploring the past."
            : "Dobar rezultat! Nastavi da istražuješ prošlost."
          : en
            ? "Every discovery starts with curiosity. Try again!"
            : "Svako otkriće počinje radoznalošću. Pokušaj ponovo!";

  return (
    <main className="min-h-screen bg-[#101e28] text-[#f5f1e9]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#d5ad69]/10" />

        <div className="relative mx-auto max-w-7xl px-6 py-10 md:py-14">
          <Link
            href="/edukativni-kutak"
            className="text-sm text-[#d5ad69] transition hover:text-white"
          >
            {en ? "← Educational Corner" : "← Edukativni kutak"}
          </Link>

          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            {en
              ? "Archaeology · National Museum Zrenjanin"
              : "Arheologija · Narodni muzej Zrenjanin"}
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            {en ? "Secrets of " : "Tajne "}
            <span className="italic text-[#d5ad69]">
              {en ? "Banat's past." : "prošlosti Banata."}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#c8c5bd]">
            {en
              ? "Discover the archaeological heritage of the Middle Banat and test your knowledge of the people and cultures that shaped this region."
              : "Otkrij arheološko nasleđe srednjeg Banata i proveri svoje znanje o narodima i kulturama koji su oblikovali ovaj prostor."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        {!started ? (
          <div className="grid overflow-hidden border border-white/10 bg-[#172b38] md:grid-cols-2">
            <div className="min-h-72 bg-[#0b151d]">
              <img
                src="/edukativni-kutak/arheopredmeti-duplerica.webp"
                alt={
                  en
                    ? "Archaeological museum objects"
                    : "Arheološki muzejski predmeti"
                }
                className="h-full w-full object-contain p-5"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-xs uppercase tracking-[0.25em] text-[#d5ad69]">
                {en ? "Test your knowledge" : "Proveri svoje znanje"}
              </p>

              <h2 className="mt-4 font-serif text-3xl md:text-4xl">
                {en ? "Ready to explore?" : "Spreman za istraživanje?"}
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#c8c5bd]">
                {en
                  ? "Answer 10 questions about prehistoric and medieval archaeological heritage. Choose one answer for each question and discover how much you know."
                  : "Odgovori na 10 pitanja o praistorijskom i srednjovekovnom arheološkom nasleđu. Izaberi jedan odgovor za svako pitanje i otkrij koliko znaš."}
              </p>

              <div className="mt-7 flex flex-wrap gap-4 text-xs text-[#b9b9b3]">
                <span>{en ? "10 questions" : "10 pitanja"}</span>
                <span>·</span>
                <span>{en ? "4 answers" : "4 odgovora"}</span>
                <span>·</span>
                <span>{en ? "One correct answer" : "Jedan tačan odgovor"}</span>
              </div>

              <button
                onClick={() => setStarted(true)}
                className="mt-9 w-full bg-[#d5ad69] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101e28] transition hover:bg-[#e6c58c]"
              >
                {en ? "Start the quiz →" : "Započni kviz →"}
              </button>
            </div>
          </div>
        ) : finished ? (
          <div className="border border-white/10 bg-[#172b38] px-7 py-12 text-center md:px-16 md:py-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
              {en ? "Quiz completed" : "Kviz je završen"}
            </p>

            <h2 className="mt-6 font-serif text-4xl md:text-5xl">
              {en ? "Your result" : "Tvoj rezultat"}
            </h2>

            <div className="mx-auto mt-9 flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-[#d5ad69]">
              <span className="font-serif text-5xl text-[#d5ad69]">
                {score}/10
              </span>
              <span className="mt-2 text-xs uppercase tracking-widest text-[#b9b9b3]">
                {en ? "Points" : "Poena"}
              </span>
            </div>

            <h3 className="mt-9 font-serif text-2xl">{resultMessage}</h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#b9b9b3]">
              {en
                ? `You answered ${score} out of 10 questions correctly. Thank you for exploring the archaeological heritage of Banat!`
                : `Tačno si odgovorio na ${score} od 10 pitanja. Hvala ti što si istraživao arheološko nasleđe Banata!`}
            </p>

            <button
              onClick={restartQuiz}
              className="mt-9 bg-[#d5ad69] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101e28] transition hover:bg-[#e6c58c]"
            >
              {en ? "Play again" : "Igraj ponovo"}
            </button>
          </div>
        ) : (
          <div className="border border-white/10 bg-[#172b38] p-6 md:p-12">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#d5ad69]">
                {en ? "Question" : "Pitanje"} {currentQuestion + 1} /{" "}
                {questions.length}
              </span>

              <span className="text-xs text-[#b9b9b3]">
                {en ? "Score" : "Rezultat"}: {score}
              </span>
            </div>

            <div className="mt-5 h-1 w-full overflow-hidden bg-[#0b151d]">
              <div
                className="h-full bg-[#d5ad69] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <h2 className="mt-10 max-w-3xl font-serif text-2xl leading-snug md:text-4xl">
              {question.question}
            </h2>

            <div className="mt-9 grid gap-4 md:grid-cols-2">
              {question.options.map((option) => {
                const isCorrect = option.id === question.correct;
                const isSelected = option.id === selectedAnswer;

                let optionStyle =
                  "border-white/10 bg-[#101e28] hover:border-[#d5ad69]/70";

                if (selectedAnswer !== null && isCorrect) {
                  optionStyle = "border-green-500 bg-green-500/10";
                } else if (isSelected && !isCorrect) {
                  optionStyle = "border-red-400 bg-red-400/10";
                }

                return (
                  <button
                    key={option.id}
                    onClick={() => chooseAnswer(option.id)}
                    disabled={selectedAnswer !== null}
                    className={`flex min-h-20 items-center gap-5 border p-5 text-left transition ${optionStyle} disabled:cursor-default`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#d5ad69]/50 text-sm text-[#d5ad69]">
                      {option.id.toUpperCase()}
                    </span>

                    <span className="text-sm leading-6 text-[#f5f1e9]">
                      {option.text}
                    </span>

                    {selectedAnswer !== null && isCorrect && (
                      <span className="ml-auto text-green-400">✓</span>
                    )}

                    {isSelected && !isCorrect && (
                      <span className="ml-auto text-red-400">✕</span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="mt-8 border-l-2 border-[#d5ad69] bg-[#101e28] p-6">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                    selectedAnswer === question.correct
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {selectedAnswer === question.correct
                    ? en
                      ? "Correct answer!"
                      : "Tačan odgovor!"
                    : en
                      ? "Not quite!"
                      : "Nije tačno!"}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#c8c5bd]">
                  {question.explanation}
                </p>

                <button
                  onClick={nextQuestion}
                  className="mt-6 bg-[#d5ad69] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101e28] transition hover:bg-[#e6c58c]"
                >
                  {currentQuestion === questions.length - 1
                    ? en
                      ? "See my result →"
                      : "Prikaži rezultat →"
                    : en
                      ? "Next question →"
                      : "Sledeće pitanje →"}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-xs text-[#999990] md:flex-row">
          <span>© Narodni muzej Zrenjanin</span>
          <span>
            MUSEION · {en ? "Archaeology quiz" : "Arheološki kviz"}
          </span>
        </div>
      </footer>
    </main>
  );
}
