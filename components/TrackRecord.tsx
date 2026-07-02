"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function TrackRecord() {
  const { t } = useLanguage();

  const STATS = [
    { value: "18+", label: t("track.stat1") },
    { value: "2,800+", label: t("track.stat2") },
    { value: "150+", label: t("track.stat3") },
    { value: "98%", label: t("track.stat4") },
  ];

  return (
    <section className="py-24 border-t border-line bg-steel/40">
      <div className="container-x">
        <p className="eyebrow mb-3">{t("track.eyebrow")}</p>
        <h2 className="font-display uppercase text-4xl lg:text-5xl mb-12">{t("track.title")}</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="spec-plate spec-plate-rivet-bottom px-6 py-8 text-center">
              <div className="font-display text-4xl lg:text-5xl text-gold">{s.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-mute mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
