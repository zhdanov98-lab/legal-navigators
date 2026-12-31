"use client";

import { useEffect, useId, useState } from "react";

type Props = {
  src: string;
  title: string;
};

export function CoverPreview({ src, title }: Props) {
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

  return (
    <>
      <button
        className="cover-button"
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Открыть первую страницу: ${title}`}
      >
        <img src={src} alt={`Первая страница: ${title}`} width={993} height={1404} />
      </button>
      {open ? (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div
            className="cover-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <p id={titleId} className="cover-lightbox-title">
              {title}
            </p>
            <img src={src} alt={`Первая страница: ${title}`} width={993} height={1404} />
            <button className="btn btn-navy modal-close" type="button" onClick={() => setOpen(false)}>
              Закрыть
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
