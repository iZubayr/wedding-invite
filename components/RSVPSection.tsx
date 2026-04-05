"use client";

import { useState } from "react";
import { Lang, translations } from "@/lib/translations";
import IslamicDivider from "./IslamicDivider";

// ============================================================
// RSVPSection — Kelasizmi? javob formasi
// ============================================================

type Choice = "coming" | "not-coming" | null;

interface Props {
  lang: Lang;
}

export default function RSVPSection({ lang }: Props) {
  const t = translations.rsvp;
  const [choice, setChoice] = useState<Choice>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!choice) {
      setError(t.selectFirst[lang]);
      return;
    }
    if (!name.trim()) {
      setError(t.nameRequired[lang]);
      return;
    }

    setLoading(true);
    // Simulatsiya: bu yerga real API chaqiruv qo'shishingiz mumkin
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  // Muvaffaqiyatli yuborilgan
  if (submitted) {
    return (
      <section
        className="section-base"
        id="rsvp"
        style={{ background: "var(--cream)" }}
      >
        <div className="success-card" style={{ maxWidth: "420px", margin: "0 auto" }}>
          <div className="success-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.8rem",
              color: "var(--navy)",
              marginBottom: "0.65rem",
              fontWeight: 400,
            }}
          >
            {t.successTitle[lang]}
          </h3>

          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.75,
            }}
          >
            {t.successMsg[lang]}
          </p>

          <IslamicDivider />

          <p
            style={{
              fontFamily: "'Amiri', serif",
              color: "var(--gold-dark)",
              fontSize: "1.15rem",
              direction: "rtl",
              marginTop: "0.5rem",
            }}
          >
            جزاكم الله خيراً
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="section-base"
      id="rsvp"
      style={{ background: "var(--cream)" }}
    >
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        {/* Sarlavha */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p className="section-eyebrow">{t.subtitle[lang]}</p>
          <h2 className="section-title">{t.title[lang]}</h2>
        </div>

        <IslamicDivider />

        {/* Forma */}
        <form onSubmit={handleSubmit} style={{ marginTop: "2rem" }} noValidate>
          {/* Tanlov tugmalari */}
          <div
            className="reveal reveal-delay-1"
            style={{ display: "flex", gap: "12px", marginBottom: "1.5rem" }}
          >
            <button
              type="button"
              className={`rsvp-choice-btn coming ${choice === "coming" ? "active" : ""}`}
              onClick={() => setChoice("coming")}
              aria-pressed={choice === "coming"}
            >
              {t.coming[lang]}
            </button>
            <button
              type="button"
              className={`rsvp-choice-btn not-coming ${choice === "not-coming" ? "active" : ""}`}
              onClick={() => setChoice("not-coming")}
              aria-pressed={choice === "not-coming"}
            >
              {t.notComing[lang]}
            </button>
          </div>

          {/* Ism input */}
          <div className="reveal reveal-delay-2" style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              className="form-input"
              placeholder={t.namePlaceholder[lang]}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label={t.namePlaceholder[lang]}
            />
          </div>

          {/* Xabar textarea */}
          <div className="reveal reveal-delay-3" style={{ marginBottom: "1.5rem" }}>
            <textarea
              className="form-input"
              placeholder={t.messagePlaceholder[lang]}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label={t.messagePlaceholder[lang]}
              rows={3}
            />
          </div>

          {/* Xato xabari */}
          {error && (
            <p
              style={{
                color: "#b94040",
                fontSize: "0.82rem",
                marginBottom: "1rem",
                textAlign: "center",
                background: "rgba(185, 64, 64, 0.07)",
                padding: "0.6rem 1rem",
                borderRadius: "10px",
                border: "1px solid rgba(185, 64, 64, 0.15)",
              }}
            >
              {error}
            </p>
          )}

          {/* Yuborish tugma */}
          <div className="reveal reveal-delay-4" style={{ textAlign: "center" }}>
            <button
              type="submit"
              className="btn-gold-solid"
              disabled={loading}
              style={{ minWidth: "200px" }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ animation: "rotatePattern 1s linear infinite" }}
                  >
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" />
                  </svg>
                  ...
                </span>
              ) : (
                t.submit[lang]
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
