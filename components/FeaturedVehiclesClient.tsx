"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function FeaturedVehiclesClient({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <p className="eyebrow mb-3">{t("featured.eyebrow")}</p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl">{t("featured.title")}</h2>
        </div>
        <Link
          href="/vehicles"
          className="text-sm font-medium text-gold hover:opacity-80 transition-opacity focus-ring"
        >
          {t("featured.viewAll")}
        </Link>
      </div>
      {children}
    </>
  );
}
