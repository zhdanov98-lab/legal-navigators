import type { Metadata } from "next";
import { loadLegalDocument } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных – Жданов А. Ю.",
  description:
    "Политика обработки персональных данных самозанятого Жданова Алексея Юрьевича.",
};

export default function PrivacyPage() {
  const doc = loadLegalDocument("privacy");
  return (
    <main className="legal-shell">
      <div className="legal-doc" dangerouslySetInnerHTML={{ __html: doc.body }} />
    </main>
  );
}
