import type { Metadata } from "next";
import { loadLegalDocument } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Публичная оферта — юридические справочники-навигаторы (PDF)",
  description:
    "Публичная оферта о предоставлении права использования электронных юридических справочников-навигаторов А. Ю. Жданова.",
};

export default function OfferPage() {
  const doc = loadLegalDocument("offer");
  return (
    <main className="legal-shell">
      <div className="legal-doc" dangerouslySetInnerHTML={{ __html: doc.body }} />
    </main>
  );
}
