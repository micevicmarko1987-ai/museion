
"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";

const images = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  src: `/memorija/predmet-${String(index + 1).padStart(2, "0")}.webp`,
}));

type MemoryCard = {
  id: number;
  src: string;
  cardId: number;
};

function shuffleCards(): MemoryCard[] {
  const cards = [...images, ...images].map((image, index) => ({
    ...image,
    cardId: index,
  }));

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
}

function createInitialCards(): MemoryCard[] {
  return [...images, ...images].map((image, index) => ({
    ...image,
    cardId: index,
  }));
}

export default function MuseumMemoryPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const [cards, setCards] = useState<MemoryCard[]>(createInitialCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);

  const completed = matched.length === 10;

  useEffect(() => {
    setCards(shuffleCards());
  }, []);

  useEffect(() => {
    if (!started || completed) return;

    const timer = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [started, completed]);

  function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function handleCardClick(cardId: number, imageId: number) {
    if (
      locked ||
      flipped.includes(cardId) ||
      matched.includes(imageId) ||
      completed
    ) {
      return;
    }

    if (!started) setStarted(true);

    if (flipped.length === 0) {
      setFlipped([cardId]);
      return;
    }

    const firstCard = cards.find((card) => card.cardId === flipped[0]);

    setMoves((current) => current + 1);
    setFlipped((current) => [...current, cardId]);

    if (firstCard && firstCard.id === imageId) {
      setMatched((current) => [...current, imageId]);
      setFlipped([]);
    } else {
      setLocked(true);

      window.setTimeout(() => {
        setFlipped([]);
        setLocked(false);
      }, 1000);
    }
  }

  function restartGame() {
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
  }

  return (
    <main className="min-h-screen bg-[#101e28] px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d5ad69]">
            MUSEION · {isEnglish ? "Educational Corner" : "Edukativni kutak"}
          </p>

          <h1 className="mb-4 font-serif text-4xl md:text-5xl">
            {isEnglish ? "Museum memory" : "Музејска меморија"}
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            {isEnglish
              ? "Discover museum objects through a memory game. Find all ten matching pairs."
              : "Упознај музејске предмете кроз игру меморије. Пронађи свих десет парова."}
          </p>
        </div>

        <div className="mb-8 grid grid-cols-3 gap-3">
          <div className="border border-white/10 bg-[#172b38] p-4 text-center">
            <p className="mb-1 text-xs text-gray-400">
              {isEnglish ? "Moves" : "Потези"}
            </p>
            <p className="text-2xl font-semibold text-[#d5ad69]">
              {moves}
            </p>
          </div>

          <div className="border border-white/10 bg-[#172b38] p-4 text-center">
            <p className="mb-1 text-xs text-gray-400">
              {isEnglish ? "Time" : "Време"}
            </p>
            <p className="text-2xl font-semibold text-[#d5ad69] tabular-nums">
              {formatTime(seconds)}
            </p>
          </div>

          <div className="border border-white/10 bg-[#172b38] p-4 text-center">
            <p className="mb-1 text-xs text-gray-400">
              {isEnglish ? "Pairs found" : "Пронађени парови"}
            </p>
            <p className="text-2xl font-semibold text-[#d5ad69]">
              {matched.length} / 10
            </p>
          </div>
        </div>

        {completed ? (
          <div className="mb-8 border border-[#d5ad69]/40 bg-[#172b38] px-6 py-10 text-center">
            <div className="mb-4 text-5xl">🏆</div>

            <h2 className="mb-3 font-serif text-3xl text-[#d5ad69]">
              {isEnglish ? "Congratulations!" : "Честитамо!"}
            </h2>

            <p className="mb-2 text-gray-200">
              {isEnglish
                ? "You found all ten pairs!"
                : "Пронашао си свих десет парова!"}
            </p>

            <p className="mb-6 text-sm text-gray-400">
              {isEnglish ? "Your result:" : "Твој резултат:"} {moves}{" "}
              {isEnglish ? "moves" : "потеза"} · {formatTime(seconds)}
            </p>

            <button
              onClick={restartGame}
              className="bg-[#d5ad69] px-7 py-3 text-sm font-semibold text-[#101e28] transition hover:bg-[#e5c58b]"
            >
              {isEnglish ? "Play again" : "Играј поново"}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 md:gap-4">
              {cards.map((card) => {
                const isFlipped = flipped.includes(card.cardId);
                const isMatched = matched.includes(card.id);
                const isVisible = isFlipped || isMatched;

                return (
                  <button
                    key={card.cardId}
                    onClick={() =>
                      handleCardClick(card.cardId, card.id)
                    }
                    disabled={isVisible || locked}
                    aria-label={
                      isVisible
                        ? `Museum object ${card.id}`
                        : isEnglish
                          ? "Hidden card"
                          : "Затворена картица"
                    }
                    className={`relative aspect-square overflow-hidden border transition-all duration-200 ${
                      isMatched
                        ? "border-[#d5ad69] bg-white"
                        : isVisible
                          ? "border-[#d5ad69] bg-white"
                          : "border-[#d5ad69]/40 bg-[#203746] hover:border-[#d5ad69] hover:bg-[#294657]"
                    }`}
                  >
                    {isVisible ? (
                      <img
                        src={card.src}
                        alt=""
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                        <span className="font-serif text-4xl text-[#d5ad69]">
                          M
                        </span>
                        <span className="text-[9px] tracking-[0.25em] text-gray-400">
                          MUSEION
                        </span>
                      </div>
                    )}

                    {isMatched && (
                      <div className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#d5ad69] text-xs text-[#101e28]">
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-center text-xs leading-6 text-gray-400">
              {isEnglish
                ? "Turn over two cards and find matching museum objects."
                : "Окрени две картице и пронађи исте музејске предмете."}
            </p>
          </>
        )}

        <div className="mt-12 border-t border-white/10 pt-6 text-center">
          <a
            href="/edukativni-kutak/kvizovi"
            className="text-sm text-[#d5ad69] transition hover:text-white"
          >
            ← {isEnglish ? "Back to quizzes" : "Назад на квизове"}
          </a>
        </div>
      </div>
    </main>
  );
}
