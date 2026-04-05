"use client";

import { Lang, translations } from "@/lib/translations";
import IslamicDivider from "./IslamicDivider";

// ============================================================
// Footer — Pastki qism
// ============================================================

interface Props {
  lang: Lang;
}

export default function Footer({ lang }: Props) {
  const t = translations.footer;

  return (
    <footer className="footer-section">
      {/* Bezak doira */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "220px",
          height: "220px",
          border: "1px solid rgba(201,168,76,0.06)",
          borderRadius: "50%",
          pointerEvents: "none",
          animation: "rotatePattern 30s linear infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "30px",
          right: "30px",
          width: "120px",
          height: "120px",
          border: "1px solid rgba(201,168,76,0.04)",
          transform: "rotate(45deg)",
          pointerEvents: "none",
        }}
      />

      <div className="footer-gold-line" />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Bismillah */}
        <p
          style={{
            fontFamily: "'Amiri', serif",
            fontSize: "1.05rem",
            color: "rgba(201,168,76,0.58)",
            direction: "rtl",
            marginBottom: "1.1rem",
            letterSpacing: "0.04em",
          }}
        >
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        {/* Ismlar */}
        <h3 className="footer-names">{t.names[lang]}</h3>

        <IslamicDivider />

        {/* Duo */}
        <p className="footer-dua">{t.dua[lang]}</p>

        {/* Arabiy duo */}
        <p
          style={{
            fontFamily: "'Amiri', serif",
            fontSize: "1.1rem",
            color: "rgba(201,168,76,0.48)",
            direction: "rtl",
            marginBottom: "1.8rem",
            letterSpacing: "0.04em",
          }}
        >
          بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
        </p>

        {/* Copyright */}
        <p className="footer-copyright">{t.copyright[lang]}</p>
      </div>
    </footer>
  );
}
