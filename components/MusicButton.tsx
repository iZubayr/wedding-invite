"use client";

import { useEffect, useRef, useState } from "react";
import { translations } from "@/lib/translations";
import type { Lang } from "@/lib/translations";

// ============================================================
// MusicButton — Suzib yuruvchi musiqa tugmasi
// Musiqa fayli: lib/translations.ts → music.src
// ============================================================

interface Props {
  lang: Lang;
}

export default function MusicButton({ lang }: Props) {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = translations.music;

  useEffect(() => {
    audioRef.current = new Audio(t.src);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;

    // Tugma faqat sahifa yuklanib bo'lgach ko'rinadi
    const timer = setTimeout(() => setVisible(true), 3600);

    return () => {
      clearTimeout(timer);
      audioRef.current?.pause();
    };
  }, [t.src]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  if (!visible) return null;

  return (
    <button
      className="music-btn"
      onClick={toggle}
      aria-label={playing ? t.pause[lang] : t.play[lang]}
      title={playing ? t.pause[lang] : t.play[lang]}
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease, transform 0.3s ease",
      }}
    >
      {playing ? (
        /* Pause ikonka */
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        /* Play ikonka */
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      )}
    </button>
  );
}
