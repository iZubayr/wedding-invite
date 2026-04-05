"use client";

import { Lang, translations } from "@/lib/translations";
import IslamicDivider from "./IslamicDivider";

// ============================================================
// LocationSection — To'y joyi
// Manzil va Google Maps havolasi
// ============================================================

interface Props {
  lang: Lang;
}

export default function LocationSection({ lang }: Props) {
  const t = translations.location;

  return (
    <section
      className="section-base"
      id="location"
      style={{
        background: "linear-gradient(160deg, var(--warm-cream) 0%, var(--cream) 100%)",
      }}
    >
      {/* Bezak element */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(45deg)",
          width: "420px",
          height: "420px",
          border: "1px solid rgba(201,168,76,0.07)",
          borderRadius: "12px",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "480px", margin: "0 auto" }}>
        {/* Sarlavha */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p className="section-eyebrow">{t.subtitle[lang]}</p>
          <h2 className="section-title">{t.title[lang]}</h2>
        </div>

        <IslamicDivider />

        {/* Joy kartasi */}
        <div className="glass-card reveal reveal-delay-1" style={{ marginTop: "2rem" }}>
          {/* Ikonka */}
          <div
            style={{
              width: "60px",
              height: "60px",
              background: "linear-gradient(135deg, rgba(201,168,76,0.14), rgba(201,168,76,0.28))",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.3rem",
              border: "1px solid rgba(201,168,76,0.38)",
              boxShadow: "var(--shadow-gold-sm)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--gold-dark)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>

          {/* Joy nomi */}
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.45rem",
              color: "var(--navy)",
              marginBottom: "0.45rem",
              fontWeight: 500,
            }}
          >
            {t.venue[lang]}
          </h3>

          {/* Manzil */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.88rem",
              color: "var(--text-muted)",
              marginBottom: "2rem",
              letterSpacing: "0.04em",
              lineHeight: 1.6,
            }}
          >
            {t.address[lang]}
          </p>

          {/* Google Maps tugma */}
          <a
            href={t.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            aria-label={t.btn[lang]}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{t.btn[lang]}</span>
          </a>

          <p
            style={{
              marginTop: "0.9rem",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              letterSpacing: "0.06em",
              opacity: 0.8,
            }}
          >
            {t.hint[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
