"use client";

import { useCallback, useEffect, useState } from "react";
import type { Lang } from "@/lib/translations";

// Komponentlar
import OpeningScreen from "@/components/OpeningScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import LocationSection from "@/components/LocationSection";
import RSVPSection from "@/components/RSVPSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MusicButton from "@/components/MusicButton";

// ============================================================
// Page — Asosiy sahifa
// Barcha komponentlar shu yerda yig'iladi
// ============================================================

export default function Page() {
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState<Lang>("latin");
  const [fading, setFading] = useState(false);

  // Kirish ekrani tugagach
  const handleOpeningComplete = useCallback(() => {
    setReady(true);
  }, []);

  // Til o'zgarganda yumshaq transition
  const handleLangChange = (newLang: Lang) => {
    if (newLang === lang) return;
    setFading(true);
    setTimeout(() => {
      setLang(newLang);
      setFading(false);
    }, 280);
  };

  // Scroll reveal - sahifa tayyor bo'lgach ishlaydi
  useEffect(() => {
    if (!ready) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    // Barcha reveal elementlarini kuzat
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ready, lang]); // lang o'zgarganda qayta ulaydi

  return (
    <>
      {/* Kirish ekrani */}
      <OpeningScreen onComplete={handleOpeningComplete} />

      {/* Asosiy kontent */}
      {ready && (
        <div
          className={`lang-transition ${fading ? "fading" : ""}`}
          style={{ opacity: fading ? 0 : 1 }}
        >
          {/* Navigatsiya */}
          <Navbar lang={lang} onLangChange={handleLangChange} />

          <main>
            {/* Hero — Bosh bo'lim */}
            <HeroSection lang={lang} />

            {/* Hisoblagich */}
            <CountdownSection lang={lang} />

            {/* Manzil */}
            <LocationSection lang={lang} />

            {/* RSVP — Kelasizmi? */}
            <RSVPSection lang={lang} />

            {/* Aloqa */}
            <ContactSection lang={lang} />
          </main>

          {/* Footer */}
          <Footer lang={lang} />

          {/* Musiqa tugmasi */}
          <MusicButton lang={lang} />
        </div>
      )}
    </>
  );
}
