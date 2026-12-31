import { SELLER, SITE, telegramBotHref, telegramBotLabel, withBasePath } from "../lib/config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p>
            <strong>{SITE.title}</strong>
          </p>
          <p>
            {SELLER.status}: {SELLER.fullName}
          </p>
          <p>
            ИНН {SELLER.inn} · {SELLER.city}
          </p>
          <p>
            Телефон: <a href={SELLER.phoneHref}>{SELLER.phone}</a>
          </p>
          <p>
            Email: <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a>
          </p>
          <p>
            Telegram-бот:{" "}
            <a href={telegramBotHref()} rel="noopener noreferrer">
              {telegramBotLabel()}
            </a>
          </p>
        </div>
        <div>
          <p>
            <a href={withBasePath("/offer/")}>Публичная оферта</a>
          </p>
          <p>
            <a href={withBasePath("/privacy/")}>Политика обработки ПДн</a>
          </p>
          <p>
            <a href={withBasePath("/offer.html")}>Оферта (offer.html)</a>
          </p>
          <p>
            <a href={withBasePath("/privacy.html")}>Политика (privacy.html)</a>
          </p>
          <p>Материалы носят информационно-справочный характер и не являются юридической консультацией.</p>
        </div>
      </div>
    </footer>
  );
}
