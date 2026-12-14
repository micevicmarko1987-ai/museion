
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../../context/LanguageContext";

const IMAGE = "/edukativni-kutak/arheopredmeti-duplerica.webp";

export default function MuseumPuzzlePage() {
  const { language } = useLanguage();
  const en = language === "en";

  const [size, setSize] = useState(3);
  const [tiles, setTiles] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [dragged, setDragged] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  const total = size * size;
  const completed = started && tiles.every((tile, index) => tile === index);

  function shufflePuzzle(level: number) {
    const count = level * level;
    let shuffled = Array.from({ length: count }, (_, i) => i);

    // Ensure the puzzle does not start solved.
    do {
      shuffled = [...shuffled].sort(() => Math.random() - 0.5);
    } while (shuffled.every((tile, index) => tile === index));

    setSize(level);
    setTiles(shuffled);
    setMoves(0);
    setSelected(null);
    setDragged(null);
    setStarted(true);
  }

  function swapTiles(first: number, second: number) {
    if (first === second || completed) return;

    setTiles((current) => {
      const next = [...current];
      [next[first], next[second]] = [next[second], next[first]];
      return next;
    });

    setMoves((current) => current + 1);
    setSelected(null);
  }

  function handleTileClick(index: number) {
    if (completed) return;

    if (selected === null) {
      setSelected(index);
    } else if (selected === index) {
      setSelected(null);
    } else {
      swapTiles(selected, index);
    }
  }

  function handleDragStart(index: number) {
    if (completed) return;
    setDragged(index);
  }

  function handleDrop(index: number) {
    if (dragged !== null) {
      swapTiles(dragged, index);
      setDragged(null);
    }
  }

  const title = en ? "Museum puzzle" : "Muzejska slagalica";

  return (
    <main className="min-h-screen bg-[#101e28] text-[#f5f1e9]">
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <Link
          href="/edukativni-kutak"
          className="text-sm text-[#d5ad69] transition hover:text-white"
        >
          {en ? "← Educational Corner" : "← Edukativni kutak"}
        </Link>

        <div className="mt-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad69]">
            {en ? "Young explorers" : "Mali istraživači"}
          </p>

          <h1 className="mt-4 font-serif text-4xl md:text-6xl">
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#c8c5bd]">
            {en
              ? "Discover museum treasures by putting the picture back together. Choose your difficulty and start exploring!"
              : "Otkrij muzejsko blago sastavljajući fotografiju. Izaberi težinu i započni svoju istraživačku avanturu!"}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-[#172b38] p-6 md:p-8">
          <p className="mb-5 text-center text-sm font-medium text-[#d5ad69]">
            {en ? "Choose difficulty" : "Izaberi težinu"}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {[2, 3, 4].map((level) => (
              <button
                key={level}
                onClick={() => shufflePuzzle(level)}
                className={`rounded-xl border px-3 py-4 transition ${
                  started && size === level
                    ? "border-[#d5ad69] bg-[#d5ad69] text-[#101e28]"
                    : "border-white/15 bg-[#101e28] text-white hover:border-[#d5ad69]"
                }`}
              >
                <span className="block text-xl font-semibold">
                  {level * level}
                </span>
                <span className="mt-1 block text-xs">
                  {en ? "pieces" : "delova"}
                </span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-[#aaa99f]">
            {en
              ? "Beginner · Explorer · Challenge"
              : "Početnik · Istraživač · Izazov"}
          </p>
        </div>

        {started && (
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="rounded-xl border border-white/10 bg-[#172b38] px-5 py-3">
                <span className="text-xs text-[#aaa99f]">
                  {en ? "Moves" : "Potezi"}
                </span>
                <span className="ml-3 text-xl font-semibold text-[#d5ad69]">
                  {moves}
                </span>
              </div>

              <button
                onClick={() => shufflePuzzle(size)}
                className="rounded-xl border border-[#d5ad69] px-5 py-3 text-sm text-[#d5ad69] transition hover:bg-[#d5ad69] hover:text-[#101e28]"
              >
                {en ? "↻ New game" : "↻ Nova igra"}
              </button>
            </div>

            <div
              className="grid aspect-square w-full gap-1 rounded-xl border-4 border-[#d5ad69]/50 bg-[#0b151d] p-1 shadow-2xl"
              style={{
                gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
              }}
            >
              {tiles.map((tile, index) => {
                const row = Math.floor(tile / size);
                const col = tile % size;

                return (
                  <button
                    key={index}
                    draggable={!completed}
                    onClick={() => handleTileClick(index)}
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => handleDrop(index)}
                    onDragEnd={() => setDragged(null)}
                    aria-label={
                      en
                        ? `Puzzle piece ${index + 1}`
                        : `Deo slagalice ${index + 1}`
                    }
                    className={`relative min-h-0 overflow-hidden rounded-sm transition ${
                      selected === index
                        ? "z-10 outline outline-4 outline-[#f5d58e]"
                        : "outline outline-1 outline-black/30"
                    } ${dragged === index ? "opacity-40" : "opacity-100"}`}
                    style={{
                      backgroundImage: `url("${IMAGE}")`,
                      backgroundSize: `${size * 100}% ${size * 100}%`,
                      backgroundPosition: `${
                        size === 1 ? 0 : (col / (size - 1)) * 100
                      }% ${size === 1 ? 0 : (row / (size - 1)) * 100}%`,
                    }}
                  >
                    {selected === index && (
                      <span className="absolute inset-0 bg-[#d5ad69]/20" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-center text-sm leading-7 text-[#aaa99f]">
              {en
                ? "Drag pieces to swap them, or tap two pieces one after another."
                : "Prevuci delove da im zameniš mesta ili dodirni dva dela jedan za drugim."}
            </p>

            {completed && (
              <div className="mt-8 rounded-2xl border border-[#d5ad69] bg-[#172b38] p-8 text-center">
                <div className="text-4xl">🏆</div>
                <h2 className="mt-4 font-serif text-3xl text-[#d5ad69]">
                  {en ? "Well done, explorer!" : "Bravo, istraživaču!"}
                </h2>
                <p className="mt-3 text-[#e4dfd4]">
                  {en
                    ? `You completed the puzzle in ${moves} moves!`
                    : `Uspešno si složio slagalicu za ${moves} poteza!`}
                </p>
                <button
                  onClick={() => shufflePuzzle(size)}
                  className="mt-6 rounded-xl bg-[#d5ad69] px-7 py-3 text-sm font-semibold text-[#101e28] transition hover:bg-[#e7c58d]"
                >
                  {en ? "Play again" : "Igraj ponovo"}
                </button>
              </div>
            )}
          </div>
        )}

        {!started && (
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#172b38]">
            <img
              src={IMAGE}
              alt={en ? "Museum archaeological collection" : "Arheološka zbirka muzeja"}
              className="aspect-[16/9] w-full object-cover"
            />
            <p className="p-5 text-center text-sm text-[#c8c5bd]">
              {en
                ? "Choose a difficulty level above to begin."
                : "Izaberi nivo težine iznad i započni igru."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
