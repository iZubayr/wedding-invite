"use client";

// ============================================================
// IslamicDivider — Bezak chizig'i
// Har bir section orasida ishlatiladi
// ============================================================

export default function IslamicDivider() {
  return (
    <div className="islamic-divider">
      <div className="divider-line" />
      <span
        className="divider-ornament"
        style={{ fontFamily: "serif", fontSize: "1.15rem", color: "var(--gold)" }}
        aria-hidden="true"
      >
        ✦
      </span>
      <span className="divider-ornament" style={{ fontSize: "0.7rem" }}>
        ◆
      </span>
      <span
        className="divider-ornament"
        style={{ fontFamily: "serif", fontSize: "1.15rem", color: "var(--gold)" }}
        aria-hidden="true"
      >
        ✦
      </span>
      <div className="divider-line" />
    </div>
  );
}
