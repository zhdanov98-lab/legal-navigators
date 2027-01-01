"use client";

import { useMemo, useState } from "react";
import { telegramBotHref } from "../lib/config";

export type CalculatorBook = {
  id: string;
  number: number;
  shortTitle: string;
  price: number;
};

const rub = (value: number) => value.toLocaleString("ru-RU") + " ₽";

export function BenefitCalculator({
  books,
  fullPrice,
  fullUpdatesPrice,
}: {
  books: CalculatorBook[];
  fullPrice: number;
  fullUpdatesPrice: number;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const separateSum = useMemo(() => books.reduce((sum, b) => sum + b.price, 0), [books]);
  const chosen = books.filter((b) => selected.includes(b.id));
  const sum = chosen.reduce((acc, b) => acc + b.price, 0);
  const rest = fullPrice - sum;

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="calc">
      <p className="lead">
        Отметьте книги, которые нужны Вам в работе, и сразу увидите, во что они обойдутся по отдельности и
        сколько стоит полный комплект из всех {books.length} книг ({rub(fullPrice)} вместо {rub(separateSum)}).
      </p>
      <div className="calc-grid">
        <ul className="calc-list">
          {books.map((book) => (
            <li key={book.id}>
              <label>
                <input
                  type="checkbox"
                  checked={selected.includes(book.id)}
                  onChange={() => toggle(book.id)}
                />
                <span>
                  {book.number}. {book.shortTitle}
                </span>
                <b>{rub(book.price)}</b>
              </label>
            </li>
          ))}
        </ul>
        <div className="calc-result" aria-live="polite">
          <p>
            Выбрано книг: <strong>{chosen.length}</strong>
          </p>
          <p className="calc-sum">
            По отдельности: <strong>{rub(sum)}</strong>
          </p>
          <p>
            Полный комплект: все {books.length} книг – <strong>{rub(fullPrice)}</strong>
          </p>
          <p>
            Полный комплект + обновления на 12 мес. – <strong>{rub(fullUpdatesPrice)}</strong>
          </p>
          {chosen.length === 0 ? (
            <p className="calc-note">Отметьте хотя бы одну книгу.</p>
          ) : rest > 0 ? (
            <p className="calc-note">
              До полного комплекта из {books.length} книг остаётся доплатить {rub(rest)} – и Вы получите ещё{" "}
              {books.length - chosen.length} книг.
              {chosen.length >= 4
                ? " Уже " + chosen.length + " книг по отдельности – это " + Math.round((sum / fullPrice) * 100) + "% цены всех " + books.length + " книг."
                : ""}
            </p>
          ) : (
            <p className="calc-note calc-warn">
              Выбранные книги по отдельности уже стоят {rub(sum)} – это на {rub(-rest)} дороже полного комплекта из{" "}
              {books.length} книг, в котором на {books.length - chosen.length} книг больше.
            </p>
          )}
          <div className="hero-actions">
            <a className="btn btn-buy" href={telegramBotHref("bundle_all15")} rel="noopener noreferrer">
              Полный комплект из {books.length} книг – {rub(fullPrice)}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
