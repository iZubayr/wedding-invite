<<<<<<< HEAD
# 💍 Zubayr & Asmo — To'y Taklifi

**Next.js 15** bilan qurilgan to'y taklifi sayti.

---

## ✏️ O'zgartirish

Barcha matnlar, sana, telefon, manzil — **bitta joyda**:

```
lib/translations.ts
```

U yerda:
- Ismlar, sana, vaqt, manzil, telefon raqam
- UZ (lotin) va UZ (kiril) tarjimalari
- To'y sanasi: `WEDDING_DATE`
- Hero rasm URL: `HERO_IMAGE_URL`
- Musiqa fayli URL: `music.src`

---

## 🚀 O'rnatish va ishga tushirish

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. Local ishga tushirish
npm run dev

# 3. Build qilish
npm run build

# 4. Production ishga tushirish
npm start
```

Local: [http://localhost:3000](http://localhost:3000)

---

## 📁 Fayl tuzilishi

```
wedding-invite/
├── app/
│   ├── layout.tsx        ← SEO metadata
│   ├── page.tsx          ← Asosiy sahifa
│   └── globals.css       ← Barcha uslublar
├── components/
│   ├── OpeningScreen.tsx ← Bismillah kirish ekrani
│   ├── Navbar.tsx        ← Navigatsiya (til almashish)
│   ├── HeroSection.tsx   ← Bosh bo'lim
│   ├── CountdownSection.tsx ← Hisoblagich
│   ├── LocationSection.tsx  ← Manzil
│   ├── RSVPSection.tsx   ← Kelasizmi? formasi
│   ├── ContactSection.tsx   ← Aloqa
│   ├── Footer.tsx        ← Pastki qism
│   ├── MusicButton.tsx   ← Musiqa tugmasi
│   └── IslamicDivider.tsx   ← Bezak chizig'i
├── lib/
│   └── translations.ts   ← ⭐ Barcha matnlar shu yerda
├── next.config.ts
├── tailwind.config.ts
└── netlify.toml          ← Netlify uchun
```

---

## 🌐 GitHub ga yuklash

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/wedding-invite.git
git push -u origin main
```

---

## ☁️ Netlify ga deploy qilish

### Variant 1 — GitHub orqali (tavsiya etiladi)

1. [netlify.com](https://netlify.com) ga kiring
2. **"Add new site"** → **"Import an existing project"**
3. GitHub reponi tanlang
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. **"Deploy site"** tugmasini bosing

### Variant 2 — Netlify CLI orqali

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

---

## 🛠️ Texnik ma'lumot

- **Framework:** Next.js 15 (App Router)
- **Til:** TypeScript
- **Uslub:** Tailwind CSS v3 + CSS custom properties
- **Animatsiya:** CSS Animations + Framer Motion (o'rnatilgan)
- **Shriftlar:** Cormorant Garamond, DM Sans, Amiri (Google Fonts)
- **Deploy:** Netlify (plugin-nextjs)

---

## 🎨 Ranglar

`app/globals.css` faylida `:root` ichida:

| O'zgaruvchi | Rang | Tavsif |
|---|---|---|
| `--cream` | `#fbf7ef` | Asosiy fon |
| `--gold` | `#c9a84c` | Oltin rang |
| `--navy` | `#1a1a2e` | To'q ko'k |
| `--text-muted` | `#8b7355` | Ikkinchi darajali matn |
=======
# wedding-invite
>>>>>>> fa9be3cd44cea809bf606526be53f3c2c5cc2368
