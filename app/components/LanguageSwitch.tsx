
"use client";

import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-[#b99356] p-1 text-sm">
      <button
        onClick={() => setLanguage("sr")}
        className={`rounded-md px-3 py-2 transition ${
          language === "sr"
            ? "bg-[#d5ad69] text-[#101e28]"
            : "text-white hover:bg-white/10"
        }`}
      >
        SR
      </button>

      <button
        onClick={() => setLanguage("en")}
        className={`rounded-md px-3 py-2 transition ${
          language === "en"
            ? "bg-[#d5ad69] text-[#101e28]"
            : "text-white hover:bg-white/10"
        }`}
      >
        EN
      </button>
    </div>
  );
}
