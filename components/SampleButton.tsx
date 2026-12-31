"use client";

import { useEffect, useId, useState } from "react";
import { SAMPLE_PDF_PATHS } from "../lib/config";

type Props = {
  bookId: string;
  title: string;
  sampleFileHint: string;
};

export function SampleButton({ bookId, title, sampleFileHint }: Props) {
  const path = SAMPLE_PDF_PATHS[bookId];
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (path) {
    return (
      <a className="btn btn-line" href={path} target="_blank" rel="noopener noreferrer">
        Скачать пример (фрагмент PDF)
      </a>
    );
  }

  return (
    <>
      <button className="btn btn-line" type="button" onClick={() => setOpen(true)}>
        Скачать пример (фрагмент PDF)
      </button>
      {open ? (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id={titleId}>Ознакомительный фрагмент</h3>
            <p>
              Для справочника «{title}» подготовлен обрезанный PDF-фрагмент. Полный файл
              после оплаты выдаётся в Telegram-боте.
            </p>
            <p>Обычная структура ознакомительного фрагмента:</p>
            <ol>
              <li>титульный лист и сведения о правообладателе;</li>
              <li>фрагмент интерактивного оглавления;</li>
              <li>несколько первых тематических разделов;</li>
              <li>пометка, что это сокращённый пример, а не полный справочник.</li>
            </ol>
            <p>
              Файл фрагмента подключается по пути <code>{sampleFileHint}</code>. После
              загрузки PDF кнопка сразу откроет этот файл.
            </p>
            <button className="btn btn-navy modal-close" type="button" onClick={() => setOpen(false)}>
              Закрыть
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
