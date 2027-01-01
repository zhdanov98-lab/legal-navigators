"use client";

import { useEffect, useState } from "react";

const ENDPOINT = "https://zhdanov-pravo-bot.vercel.app/api/starter";

export function StarterCounter({ limit = 50 }: { limit?: number }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch(ENDPOINT, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!alive) return;
          if (data && typeof data.remaining === "number") setRemaining(data.remaining);
          setLoaded(true);
        })
        .catch(() => {
          if (alive) setLoaded(true);
        });
    load();
    const timer = window.setInterval(load, 60000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);

  const shown = remaining ?? limit;
  const percent = Math.max(0, Math.min(100, (shown / limit) * 100));

  return (
    <div className="starter-counter" aria-live="polite">
      <div className="starter-bar">
        <span style={{ width: percent + "%" }} />
      </div>
      <p>
        {loaded && remaining === null
          ? "Предложение действует для первых " + limit + " покупателей полного комплекта."
          : remaining === 0
            ? "Все " + limit + " мест «Стартового комплекта 2027» уже заняты."
            : "Осталось " + shown + " из " + limit + " мест"}
      </p>
    </div>
  );
}
