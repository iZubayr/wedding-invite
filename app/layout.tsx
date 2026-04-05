import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zubayr & Asmo — To'y Taklifi",
  description:
    "Zubayr va Asmo nikoh to'yiga taklif. 7-avgust 2026, Guliston To'y Saroyi.",
  keywords: ["to'y", "nikoh", "wedding", "invitation", "Zubayr", "Asmo"],
  openGraph: {
    title: "Zubayr & Asmo — To'y Taklifi",
    description: "7-avgust 2026 · Guliston To'y Saroyi · Toshkent",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
