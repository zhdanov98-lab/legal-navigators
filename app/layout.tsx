import type { Metadata } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { TOTAL_BOOKS_COUNT, TOTAL_PAGES, TOTAL_PAGES_ROUNDED_DOWN } from "../lib/catalog";
import { SITE, SITE_URL, withBasePath } from "../lib/config";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const serif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  variable: "--font-serif",
});

const dynamicDescription = `Авторские электронные правовые навигаторы А. Ю. Жданова (ст. 1260 ГК РФ, ${TOTAL_BOOKS_COUNT} основных составных произведений, актуальность на 01.01.2027, более ${TOTAL_PAGES_ROUNDED_DOWN.toLocaleString("ru-RU")} страниц – ${TOTAL_PAGES.toLocaleString("ru-RU")} стр.).`;

export const metadata: Metadata = {
  title: SITE.title,
  description: dynamicDescription,
  icons: { icon: withBasePath("/favicon.svg") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <meta property="og:title" content={SITE.title} />
        <meta property="og:description" content={dynamicDescription} />
        <meta property="og:image" content={`${SITE_URL}/og.jpg`} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${sans.variable} ${serif.variable}`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
