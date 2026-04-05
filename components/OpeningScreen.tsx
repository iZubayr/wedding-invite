"use client";

import { useEffect, useState } from "react";

// ============================================================
// OpeningScreen — Bismillah kirish ekrani
// 3.4 soniya ko'rinadi, keyin avtomatik yopiladi
// ============================================================

interface Props {
  onComplete: () => void;
}

export default function OpeningScreen({ onComplete }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 3400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="opening-screen" style={{ pointerEvents: "all" }}>
      {/* Aylanuvchi naqsh halqalari */}
      <div
        style={{
          position: "absolute",
          width: "320px",
          height: "320px",
          border: "1px solid rgba(201,168,76,0.14)",
          borderRadius: "50%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          animation: "rotatePattern 22s linear infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "210px",
          height: "210px",
          border: "1px solid rgba(201,168,76,0.09)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(45deg)",
          animation: "rotatePattern 16s linear infinite reverse",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "140px",
          height: "140px",
          border: "1px solid rgba(201,168,76,0.07)",
          borderRadius: "50%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          animation: "rotatePattern 10s linear infinite",
        }}
      />

      {/* Matn */}
      <div style={{ textAlign: "center", zIndex: 10, padding: "0 2rem" }}>
        <p className="bismillah-text" style={{ direction: "rtl" }}>
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        {/* Kichik bezak chizig'i */}
        <div
          className="islamic-divider"
          style={{ marginTop: "1.4rem", maxWidth: "200px", margin: "1.4rem auto 0" }}
        >
          <div className="divider-line" />
          <span className="divider-ornament" style={{ fontSize: "1rem" }}>
            ✦
          </span>
          <div className="divider-line" />
        </div>
      </div>
    </div>
  );
}
