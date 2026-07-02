"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  const STATS = [
    { value: "18+", label: t("hero.stat1") },
    { value: "2,800+", label: t("hero.stat2") },
    { value: "98%", label: t("hero.stat3") },
  ];

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(231,168,61,0.12), transparent 55%), linear-gradient(180deg, rgba(14,16,19,0.4) 0%, rgba(14,16,19,0.7) 55%, #0e1013 100%)",
          }}
        />
        <div className="absolute inset-0">
          <Image
            src="/uploads/hero-bg.png"
            alt="Hero background"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
      </div>

      <div className="relative container-x pt-40 pb-16 lg:pb-24">
        <p className="eyebrow mb-5">{t("hero.eyebrow")}</p>
        <h1 className="font-display uppercase leading-[0.95] text-[15vw] sm:text-6xl lg:text-8xl tracking-tight max-w-4xl">
          {t("hero.title1")} <span className="text-gold">{t("hero.title2")}</span> {t("hero.title3")}
        </h1>
        <p className="mt-6 max-w-xl text-paper-dim text-base lg:text-lg leading-relaxed">
          {t("hero.subtitle")}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/vehicles" className="btn-gold">
            {t("hero.explore")}
          </Link>
          <Link href="/#service" className="btn-outline">
            {t("hero.service")}
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-3 max-w-2xl border-t border-line pt-6">
          {STATS.map((s) => (
            <div key={s.label} className="pr-4">
              <div className="font-display text-3xl lg:text-4xl text-paper">{s.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-mute mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative hidden lg:flex container-x pb-8 justify-end">
        <div className="flex items-center gap-2 text-mute text-xs font-mono uppercase tracking-widest">
          <span className="w-6 h-px bg-line" />
          {t("hero.scroll")}
        </div>
      </div>
    </section>
  );
}
