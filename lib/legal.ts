import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BASE_PATH, SELLER, TELEGRAM_BOT_URL, telegramBotLabel } from "./config";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function botAnchor(): string {
  const label = escapeHtml(telegramBotLabel());
  const href = escapeHtml(TELEGRAM_BOT_URL);
  return `<a href="${href}" rel="noopener noreferrer">${label}</a>`;
}

function fillPlaceholders(html: string): string {
  const bot = botAnchor();
  const inn = escapeHtml(SELLER.inn);
  const phone = escapeHtml(SELLER.phone);
  const email = escapeHtml(SELLER.email);

  return html
    .replaceAll('<span class="placeholder">[указать ИНН]</span>', inn)
    .replaceAll("[указать ИНН]", inn)
    .replaceAll(
      '<span class="placeholder">[указать @username Telegram-бота]</span>',
      bot,
    )
    .replaceAll("[указать @username Telegram-бота]", bot)
    .replaceAll(
      '<span class="placeholder">[указать URL-адрес Политики обработки ПДн]</span>',
      `<a href="${BASE_PATH}/privacy/">/privacy</a>`,
    )
    .replaceAll(
      "[указать URL-адрес Политики обработки ПДн]",
      `<a href="${BASE_PATH}/privacy/">/privacy</a>`,
    )
    .replaceAll(
      '<span class="placeholder">[указать контактный телефон при желании]</span>',
      `<a href="${SELLER.phoneHref}">${phone}</a>`,
    )
    .replaceAll(
      "[указать контактный телефон при желании]",
      `<a href="${SELLER.phoneHref}">${phone}</a>`,
    )
    .replaceAll("zhdanov98@gmail.com", email);
}

export function loadLegalDocument(kind: "offer" | "privacy"): {
  title: string;
  body: string;
} {
  const file = kind === "offer" ? "offer-source.html" : "privacy-source.html";
  const raw = readFileSync(join(process.cwd(), "content", file), "utf8");
  const filled = fillPlaceholders(raw);

  if (filled.includes("[указать") || filled.includes('class="placeholder"')) {
    throw new Error(`В документе ${file} остались незаполненные плейсхолдеры`);
  }

  const titleMatch = filled.match(/<title>([^<]*)<\/title>/i);
  const mainMatch = filled.match(/<main[\s\S]*?<\/main>/i);

  if (!mainMatch) {
    throw new Error(`Не удалось прочитать содержимое документа ${file}`);
  }

  const crossLinks =
    kind === "offer"
      ? `<p class="legal-crosslinks">Связанный документ: <a href="${BASE_PATH}/privacy/">Политика обработки персональных данных</a> · <a href="${BASE_PATH}/">Вернуться на витрину</a></p>`
      : `<p class="legal-crosslinks">Связанный документ: <a href="${BASE_PATH}/offer/">Публичная оферта</a> · <a href="${BASE_PATH}/">Вернуться на витрину</a></p>`;

  return {
    title:
      titleMatch?.[1]?.trim() ||
      (kind === "offer"
        ? "Публичная оферта"
        : "Политика обработки персональных данных"),
    body: `${crossLinks}${mainMatch[0]}${crossLinks}`,
  };
}
