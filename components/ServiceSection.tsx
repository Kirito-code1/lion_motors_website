"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function ServiceSection() {
  const { t } = useLanguage();

  const FEATURES = [
    { title: t("service.f1.title"), body: t("service.f1.body") },
    { title: t("service.f2.title"), body: t("service.f2.body") },
    { title: t("service.f3.title"), body: t("service.f3.body") },
    { title: t("service.f4.title"), body: t("service.f4.body") },
  ];

  return (
    <section id="service" className="py-24 lg:py-32 border-t border-line bg-steel/40">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative h-80 lg:h-[28rem] order-2 lg:order-1">
          <Image
            src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1000&q=80"
            alt="Service Center"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 spec-plate spec-plate-rivet-bottom px-4 py-3">
            <div className="font-display text-2xl text-gold">24/7</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-mute">
              {t("service.roadside")}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-3">{t("service.eyebrow")}</p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl leading-tight">
            {t("service.title")}
          </h2>
          <p className="mt-5 text-paper-dim leading-relaxed max-w-lg">
            {t("service.subtitle")}
          </p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="border-l-2 border-gold/60 pl-4">
                <dt className="font-display uppercase text-base tracking-wide">{f.title}</dt>
                <dd className="mt-2 text-sm text-paper-dim leading-relaxed">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
