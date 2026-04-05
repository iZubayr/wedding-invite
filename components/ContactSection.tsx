"use client";

import { Lang, translations } from "@/lib/translations";
import IslamicDivider from "./IslamicDivider";

// ============================================================
// ContactSection — Aloqa bo'limi
// Telefon raqam: lib/translations.ts → contact.phone
// ============================================================

interface Props {
  lang: Lang;
}

export default function ContactSection({ lang }: Props) {
  const t = translations.contact;

  return (
    <section
      className="section-base"
      id="contact"
      style={{
        background: "linear-gradient(160deg, var(--warm-cream) 0%, var(--cream) 100%)",
      }}
    >
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        {/* Sarlavha */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p className="section-eyebrow">{t.subtitle[lang]}</p>
          <h2 className="section-title">{t.title[lang]}</h2>
        </div>

        <IslamicDivider />

        {/* Telefon kartasi */}
        <div className="glass-card reveal reveal-delay-1" style={{ marginTop: "2rem" }}>
          {/* Ikonka */}
          <div
            style={{
              width: "64px",
              height: "64px",
              background:
                "linear-gradient(135deg, rgba(201,168,76,0.14), rgba(201,168,76,0.28))",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.3rem",
              border: "1px solid rgba(201,168,76,0.35)",
              boxShadow: "var(--shadow-gold-sm)",
            }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--gold-dark)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>

          {/* Label */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              marginBottom: "0.55rem",
            }}
          >
            {t.label[lang]}
          </p>

          {/* Telefon raqam */}
          <a
            href={t.phoneHref}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.65rem",
              color: "var(--navy)",
              textDecoration: "none",
              display: "block",
              marginBottom: "0.55rem",
              transition: "color 0.3s ease",
              fontWeight: 400,
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--gold-dark)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--navy)")
            }
            aria-label={`${t.label[lang]}: ${t.phone[lang]}`}
          >
            {t.phone[lang]}
          </a>

          {/* Maslahat */}
          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              letterSpacing: "0.04em",
              marginBottom: "1.8rem",
              lineHeight: 1.6,
            }}
          >
            {t.hint[lang]}
          </p>

          {/* Qo'ng'iroq tugma */}
          <a
            href={t.phoneHref}
            className="btn-gold"
            aria-label={t.label[lang]}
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
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{t.label[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
