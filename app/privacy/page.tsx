"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const SECTIONS = [
  { key: "privacy.section1" },
  { key: "privacy.section2" },
  { key: "privacy.section3" },
  { key: "privacy.section4" },
  { key: "privacy.section5" },
  { key: "privacy.section6" },
  { key: "privacy.section7" },
  { key: "privacy.section8" },
] as const;

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-x max-w-3xl">
          <p className="eyebrow mb-3">{t("privacy.updated")}</p>
          <h1 className="font-display uppercase text-4xl lg:text-5xl mb-6">
            {t("privacy.title")}
          </h1>
          <p className="text-paper-dim leading-relaxed mb-10">
            {t("privacy.intro")}
          </p>

          <div className="flex flex-col gap-8">
            {SECTIONS.map((s) => (
              <div key={s.key}>
                <h2 className="font-display uppercase text-lg text-gold mb-2">
                  {t(`${s.key}.title`)}
                </h2>
                <p className="text-sm text-paper-dim leading-relaxed">
                  {t(`${s.key}.body`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
