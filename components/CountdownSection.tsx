"use client";

import { useEffect, useRef, useState } from "react";
import { Lang, translations, WEDDING_DATE } from "@/lib/translations";
import IslamicDivider from "./IslamicDivider";

// ============================================================
// CountdownSection — To'ygacha hisoblagich
// To'y sanasi: WEDDING_DATE (lib/translations.ts da o'zgartiring)
// ============================================================

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = WEDDING_DATE.getTime() - now.getTime();

  if (diff <= 0) return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

  const totalSeconds = Math.floor(diff / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  return {
    months: Math.floor(totalDays / 30),
    days: totalDays % 30,
    hours: totalHours % 24,
    minutes: totalMinutes % 60,
    seconds: totalSeconds % 60,
  };
}

// Raqam flip animatsiyasi uchun kichik komponent
function FlipNumber({ value, label }: { value: string; label: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (value !== prevRef.current) {
      setFlipping(true);
      const t = setTimeout(() => {
        setDisplayValue(value);
        setFlipping(false);
      }, 180);
      prevRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  return (
    <div className="countdown-item">
      <span
        className={`countdown-number ${flipping ? "flip" : ""}`}
        style={{
          transformOrigin: "center",
          transform: flipping ? "scaleY(0.6)" : "scaleY(1)",
          transition: "transform 0.18s ease-in",
        }}
      >
        {displayValue}
      </span>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

interface Props {
  lang: Lang;
}

export default function CountdownSection({ lang }: Props) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());
  const t = translations.countdown;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  const units = [
    { value: pad(timeLeft.months), label: t.months[lang] },
    { value: pad(timeLeft.days), label: t.days[lang] },
    { value: pad(timeLeft.hours), label: t.hours[lang] },
    { value: pad(timeLeft.minutes), label: t.minutes[lang] },
    { value: pad(timeLeft.seconds), label: t.seconds[lang] },
  ];

  return (
    <section className="section-base date-section-bg" id="countdown">
      {/* Bezak doiralar */}
      <div
        className="geo-ornament"
        style={{
          top: "-70px",
          right: "-70px",
          width: "320px",
          height: "320px",
          border: "1px solid var(--gold)",
          borderRadius: "50%",
        }}
      />
      <div
        className="geo-ornament"
        style={{
          bottom: "-50px",
          left: "-50px",
          width: "220px",
          height: "220px",
          border: "1px solid var(--gold)",
          transform: "rotate(45deg)",
          opacity: 0.04,
        }}
      />

      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* Katta sana raqami */}
        <div className="reveal" style={{ marginBottom: "0.8rem" }}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.68rem",
              letterSpacing: "0.34em",
              color: "rgba(201,168,76,0.65)",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
            }}
          >
            {t.day[lang]}
          </p>
          <div className="date-big">07</div>
          <div className="date-month-year">{t.date[lang]}</div>
        </div>

        <IslamicDivider />

        {/* Sarlavha */}
        <div className="reveal reveal-delay-1" style={{ marginBottom: "0.8rem" }}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.38)",
              textTransform: "uppercase",
            }}
          >
            {t.title[lang]}{" "}
            <span style={{ color: "var(--gold)" }}>{t.subtitle[lang]}</span>
          </p>
        </div>

        {/* Hisoblagich */}
        <div className="countdown-grid reveal reveal-delay-2">
          {units.map((unit, i) => (
            <div
              key={unit.label}
              style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem" }}
            >
              <FlipNumber value={unit.value} label={unit.label} />
              {i < units.length - 1 && (
                <span className="countdown-separator">:</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
