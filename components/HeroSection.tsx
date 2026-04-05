"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Lang, translations, HERO_IMAGE_URL } from "@/lib/translations";

// ============================================================
// HeroSection — Bosh sahifa (to'liq ekran)
// Fon rasm: HERO_IMAGE_URL (lib/translations.ts da o'zgartiring)
// ============================================================

interface Props {
  lang: Lang;
}

export default function HeroSection({ lang }: Props) {
  const particleContainerRef = useRef<HTMLDivElement>(null);
  const t = translations.hero;

  // Suzuvchi oltin zarrachalar
  useEffect(() => {
    const container = particleContainerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      const el = document.createElement("div");
      el.className = "particle";
      const size = Math.random() * 6 + 3;
      const left = Math.random() * 100;
      const duration = Math.random() * 8 + 7;
      const delay = Math.random() * 4;
      el.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        bottom: -10px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      container.appendChild(el);
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, (duration + delay) * 1000);
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" id="hero">
      {/* Fon rasm */}
      <div className="hero-bg">
        <Image
          src={HERO_IMAGE_URL}
          alt="Muslim wedding couple"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
          quality={85}
        />
      </div>

      {/* Qoraytirgich qatlam */}
      <div className="hero-overlay" />

      {/* Oltin naqsh qatlam */}
      <div className="gold-pattern-overlay" />

      {/* Zarrachalar konteyner */}
      <div
        ref={particleContainerRef}
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      />

      {/* Asosiy kontent */}
      <div className="hero-content">
        {/* Quran oyati */}
        <p className="quran-verse">{t.quranVerse[lang]}</p>

        {/* Juft ismlari */}
        <h1 className="couple-names">
          {t.nameArabicGroom[lang]}
          <br />
          <span style={{ color: "var(--gold)", fontSize: "0.65em", fontWeight: 300 }}>
            &
          </span>
          <br />
          {t.nameArabicBride[lang]}
        </h1>

        <p className="couple-names-sub">{t.nameSubtitle[lang]}</p>

        {/* Sana va vaqt */}
        <p className="hero-date">{t.date[lang]}</p>
        <p className="hero-time">{t.time[lang]}</p>

        {/* Pastga scroll ko'rsatkichi */}
        <div
          style={{
            marginTop: "2.8rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.58,
          }}
        >
          <div
            style={{
              width: "1px",
              height: "44px",
              background: "linear-gradient(to bottom, transparent, var(--gold))",
              animation: "gentleFloat 2.2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.48)",
              textTransform: "uppercase",
            }}
          >
            {t.scrollHint[lang]}
          </span>
        </div>
      </div>
    </section>
  );
}
