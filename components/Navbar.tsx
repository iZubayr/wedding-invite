"use client";

import { useEffect, useState } from "react";
import { Lang, translations } from "@/lib/translations";

// ============================================================
// Navbar — Yuqori navigatsiya paneli
// Scroll bo'lganda shaffof fon paydo bo'ladi
// ============================================================

interface Props {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export default function Navbar({ lang, onLangChange }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const t = translations.navbar;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-logo">{t.logo[lang]}</div>

      <div className="lang-switcher" role="group" aria-label="Til tanlash">
        <button
          className={`lang-btn ${lang === "latin" ? "active" : ""}`}
          onClick={() => onLangChange("latin")}
          aria-label="Lotin yozuviga o'tish"
          aria-pressed={lang === "latin"}
        >
          {t.langLatin.latin}
        </button>
        <button
          className={`lang-btn ${lang === "cyrillic" ? "active" : ""}`}
          onClick={() => onLangChange("cyrillic")}
          aria-label="Kiril yozuviga o'tish"
          aria-pressed={lang === "cyrillic"}
        >
          {t.langCyrillic.cyrillic}
        </button>
      </div>
    </nav>
  );
}
