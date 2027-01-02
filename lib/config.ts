/**
 * Центральная конфигурация витрины.
 * Ссылка на бота и username задаются только здесь.
 */

/** Базовый префикс для GitHub Pages. */
export const BASE_PATH = "/legal-navigators";

/** Полный публичный URL сайта (для Open Graph). */
export const SITE_URL = "https://zhdanov98-lab.github.io/legal-navigators";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

/** Полная ссылка на Telegram-бот. */
export const TELEGRAM_BOT_URL = "https://t.me/zhdanov_pravo_bot";

/** Username бота без @. Используется в оферте, политике и подписях. */
export const TELEGRAM_BOT_USERNAME = "zhdanov_pravo_bot";

export const SELLER = {
  status: "Самозанятый (плательщик НПД)",
  fullName: "Жданов Алексей Юрьевич",
  shortName: "А. Ю. Жданов",
  inn: "272313923829",
  city: "г. Хабаровск",
  phone: "+7 (914) 158-00-05",
  phoneHref: "tel:+79141580005",
  email: "zhdanov98@gmail.com",
} as const;

export const SITE = {
  title: "Юридические справочники-навигаторы",
  subtitle:
    "авторские электронные правовые навигаторы А. Ю. Жданова (ст. 1260 ГК РФ, 16 основных составных произведений собственного создания, актуальность по состоянию на 01.01.2027, более 31 200 страниц)",
  totalPagesLabel: "более 31 200 страниц",
  yearLabel: "2026–2027",
} as const;

/**
 * Ознакомительные фрагменты PDF.
 */
export const SAMPLE_PDF_PATHS: Record<string, string | null> = {
  "pp-vs-koap": withBasePath("/samples/pp-vs-koap.pdf"),
  "military-reviews": withBasePath("/samples/military-reviews.pdf"),
  "pp-vas": withBasePath("/samples/pp-vas.pdf"),
  "pp-vs-civil": withBasePath("/samples/pp-vs-civil.pdf"),
  "reviews-kas-koap": withBasePath("/samples/reviews-kas-koap.pdf"),
  "pp-vs-criminal": withBasePath("/samples/pp-vs-criminal.pdf"),
  "reviews-gpk": withBasePath("/samples/reviews-gpk.pdf"),
  "reviews-apk": withBasePath("/samples/reviews-apk.pdf"),
  "ks-rf": withBasePath("/samples/ks-rf.pdf"),
  nedvizhimost: withBasePath("/samples/nedvizhimost.pdf"),
  "gpk-razjasneniya": withBasePath("/samples/gpk-razjasneniya.pdf"),
  "apk-razjasneniya": withBasePath("/samples/apk-razjasneniya.pdf"),
  bankrotstvo: withBasePath("/samples/bankrotstvo.pdf"),
  nalogi: withBasePath("/samples/nalogi.pdf"),
  ispolnitelnoe: withBasePath("/samples/ispolnitelnoe.pdf"),
  realtors: withBasePath("/samples/realtors.pdf"),
  "serial-killers": withBasePath("/samples/serial-killers.pdf"),
};

export function telegramBotHref(start?: string): string {
  const url = TELEGRAM_BOT_URL.trim() || `https://t.me/${TELEGRAM_BOT_USERNAME.trim().replace(/^@/, "")}`;
  if (!start) return url;
  const payload = start.trim();
  if (!payload) return url;
  const join = url.includes("?") ? "&" : "?";
  return `${url}${join}start=${encodeURIComponent(payload)}`;
}

export function telegramBotLabel(): string {
  const username = TELEGRAM_BOT_USERNAME.trim().replace(/^@/, "");
  if (username) return `@${username}`;
  return TELEGRAM_BOT_URL;
}
