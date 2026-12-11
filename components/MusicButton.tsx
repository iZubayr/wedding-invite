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
    const audio = audioRef.current;
    if (audio) audio.volume = 0.2;

    // Tugma faqat sahifa yuklanib bo'lgach ko'rinadi
    const timer = setTimeout(() => setVisible(true), 3600);

    return () => {
      clearTimeout(timer);
      audio?.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      // Media events keep the button in sync if playback is interrupted.
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={t.src}
        preload="none"
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      {visible && (
        <button
          className="music-btn"
          onClick={toggle}
          aria-label={playing ? t.pause[lang] : t.play[lang]}
          title={playing ? t.pause[lang] : t.play[lang]}
          style={{
            opacity: 1,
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
      )}
    </>
  );
}
