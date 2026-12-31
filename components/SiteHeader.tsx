"use client";

import { useState } from "react";
import { SITE, telegramBotHref, withBasePath } from "../lib/config";

const LINKS = [
  { href: withBasePath("/#how"), label: "Как купить" },
  { href: withBasePath("/#catalog"), label: "Каталог" },
  { href: withBasePath("/#bundles"), label: "Комплекты" },
  { href: withBasePath("/#payment"), label: "Оплата" },
  { href: withBasePath("/#refund"), label: "Возврат" },
  { href: withBasePath("/#contacts"), label: "Контакты" },
  { href: withBasePath("/offer/"), label: "Оферта" },
  { href: withBasePath("/privacy/"), label: "Политика ПДн" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href={withBasePath("/")}>
          <strong>{SITE.title}</strong>
          <span>Авторские PDF-навигаторы судебного юриста А. Ю. Жданова</span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Меню
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={telegramBotHref()} rel="noopener noreferrer">
            Telegram-бот
          </a>
        </nav>
      </div>
    </header>
  );
}
