// ============================================================
// translations.ts
// Barcha matnlarni shu yerda o'zgartiring
// Til: "latin" = Lotin, "cyrillic" = Kiril
// ============================================================

export type Lang = "latin" | "cyrillic";

export const translations = {
  // ---------- NAVBAR ----------
  navbar: {
    logo: { latin: "Z & A", cyrillic: "З & А" },
    langLatin: { latin: "UZ", cyrillic: "UZ" },
    langCyrillic: { latin: "УЗ", cyrillic: "УЗ" },
  },

  // ---------- HERO ----------
  hero: {
    quranVerse: {
      latin: "﴿ وَخَلَقْنَاكُمْ أَزْوَاجًا ﴾",
      cyrillic: "﴿ وَخَلَقْنَاكُمْ أَزْوَاجًا ﴾",
    },
    nameArabicGroom: { latin: "Zubayr", cyrillic: "Зубайр" },
    nameArabicBride: { latin: "Asmo", cyrillic: "Асмо" },
    nameSubtitle: {
      latin: "(Zubayr va Asmo)",
      cyrillic: "(Зубайр ва Асмо)",
    },
    date: { latin: "Shanba, 7-avgust 2030", cyrillic: "Шанба, 7-август 2030" },
    time: { latin: "Soat 10:00 da", cyrillic: "Соат 10:00 да" },
    scrollHint: { latin: "Pastga", cyrillic: "Пастга" },
  },

  // ---------- COUNTDOWN ----------
  countdown: {
    title: { latin: "To'y kunigacha", cyrillic: "Тўй кунигача" },
    subtitle: { latin: "QOLDI", cyrillic: "ҚОЛДИ" },
    day: { latin: "SHANBA", cyrillic: "ШАНБА" },
    date: { latin: "7-AVGUST 2030", cyrillic: "7-АВГУСТ 2030" },
    months: { latin: "OY", cyrillic: "ОЙ" },
    days: { latin: "KUN", cyrillic: "КУН" },
    hours: { latin: "SOAT", cyrillic: "СОАТ" },
    minutes: { latin: "DAQIQA", cyrillic: "ДАҚИҚА" },
    seconds: { latin: "SONIYA", cyrillic: "СОНИЯ" },
  },

  // ---------- LOCATION ----------
  location: {
    subtitle: { latin: "TO'Y JOYI", cyrillic: "ТЎЙ ЖОЙИ" },
    title: { latin: "Manzil", cyrillic: "Манзил" },
    venue: { latin: "Guliston To'y Saroyi", cyrillic: "Гулистон Тўй Саройи" },
    address: {
      latin: "Toshkent sh., Yunusobod tumani",
      cyrillic: "Тошкент ш., Юнусобод тумани",
    },
    btn: { latin: "Manzilni ochish", cyrillic: "Манзилни очиш" },
    hint: {
      latin: "Google Maps orqali ko'rish",
      cyrillic: "Google Maps орқали кўриш",
    },
    // ⬇ Google Maps manzilni shu yerda o'zgartiring
    mapsUrl: "https://maps.google.com/?q=Toshkent+Yunusobod",
  },

  // ---------- RSVP ----------
  rsvp: {
    subtitle: { latin: "JAVOB BERING", cyrillic: "ЖАВОБ БЕРИНГ" },
    title: { latin: "To'yga kelasizmi?", cyrillic: "Тўйга келасизми?" },
    coming: { latin: "Ha, albatta boraman", cyrillic: "Ҳа, албатта бораман" },
    notComing: {
      latin: "Yo'q, bora olmayman",
      cyrillic: "Йўқ, бора олмайман",
    },
    namePlaceholder: { latin: "Ismingiz", cyrillic: "Исмингиз" },
    messagePlaceholder: {
      latin: "Xabar qoldiring (ixtiyoriy)",
      cyrillic: "Хабар қолдиринг (ихтиёрий)",
    },
    submit: { latin: "Yuborish", cyrillic: "Юбориш" },
    successTitle: { latin: "Rahmat!", cyrillic: "Раҳмат!" },
    successMsg: {
      latin: "Javobingiz qabul qilindi. Siz bilan uchrashishni sabrsizlik bilan kutamiz!",
      cyrillic: "Жавобингиз қабул қилинди. Сиз билан учрашишни сабрсизлик билан кутамиз!",
    },
    selectFirst: {
      latin: "Iltimos, avval javobni tanlang",
      cyrillic: "Илтимос, аввал жавобни танланг",
    },
    nameRequired: {
      latin: "Ismingizni kiriting",
      cyrillic: "Исмингизни киритинг",
    },
  },

  // ---------- CONTACT ----------
  contact: {
    subtitle: { latin: "ALOQA", cyrillic: "АЛОҚА" },
    title: { latin: "Bog'lanish", cyrillic: "Боғланиш" },
    label: { latin: "Qo'ng'iroq qilish", cyrillic: "Қўнғироқ қилиш" },
    // ⬇ Telefon raqamni shu yerda o'zgartiring
    phone: { latin: "+998 90 123 45 67", cyrillic: "+998 90 123 45 67" },
    phoneHref: "tel:+998901234567",
    hint: {
      latin: "Savollaringiz bo'lsa, qo'ng'iroq qiling",
      cyrillic: "Саволларингиз бўлса, қўнғироқ қилинг",
    },
  },

  // ---------- FOOTER ----------
  footer: {
    names: { latin: "Zubayr & Asmo", cyrillic: "Зубайр & Асмо" },
    dua: {
      latin: "Alloh taolo bu oilaga baxt va baraka bersin. Omin.",
      cyrillic: "Аллоҳ таоло бу оилага бахт ва барака берсин. Омин.",
    },
    copyright: {
      latin: "© 2026 · Barchasi sevgi bilan",
      cyrillic: "© 2026 · Барчаси севги билан",
    },
  },

  // ---------- MUSIC BUTTON ----------
  music: {
    play: { latin: "Musiqani boshlash", cyrillic: "Мусиқани бошлаш" },
    pause: { latin: "Musiqani to'xtatish", cyrillic: "Мусиқани тўхтатиш" },
    // ⬇ Musiqa URL sini shu yerda o'zgartiring
    src: "https://mp3.muzfine.net/files/2025-02/muhammad-al-muqit-wedding-nasheed.mp3",
  },
} as const;

// To'y sanasi — shu yerda o'zgartiring
export const WEDDING_DATE = new Date("2030-08-07T10:00:00");

// Hero rasm URL — shu yerda o'zgartiring
export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1513279922550-250c2129b13a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
