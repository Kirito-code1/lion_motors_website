"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function PartsSection() {
  const { t } = useLanguage();

  const CATEGORIES = [
    { title: t("parts.c1.title"), body: t("parts.c1.body") },
    { title: t("parts.c2.title"), body: t("parts.c2.body") },
    { title: t("parts.c3.title"), body: t("parts.c3.body") },
    { title: t("parts.c4.title"), body: t("parts.c4.body") },
  ];

  return (
    <section id="parts" className="py-24 lg:py-32 border-t border-line">
      <div className="container-x">
        <p className="eyebrow mb-3">{t("parts.eyebrow")}</p>
        <h2 className="font-display uppercase text-4xl lg:text-5xl max-w-xl">
          {t("parts.title")}
        </h2>
        <p className="mt-5 text-paper-dim leading-relaxed max-w-lg">
          {t("parts.subtitle")}
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {CATEGORIES.map((c, i) => (
            <div key={c.title} className="bg-ink p-7 flex flex-col gap-4">
              <span className="font-mono text-xs text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display uppercase text-lg">{c.title}</h3>
              <p className="text-sm text-paper-dim leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
