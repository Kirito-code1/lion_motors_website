"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CreditCalculator from "@/components/CreditCalculator";
import TestDriveForm from "@/components/TestDriveForm";
import ReviewsSection from "@/components/ReviewsSection";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig } from "@/lib/siteConfig";
import type { Vehicle } from "@/lib/vehicles";

export default function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const { t } = useLanguage();

  const brandName = vehicle.name.split(" ").slice(-1)[0];

  return (
    <>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-x">
          <p className="text-xs text-mute font-mono mb-6">
            <Link href="/" className="hover:text-gold">
              {t("catalog.breadcrumbHome")}
            </Link>{" "}
            /{" "}
            <Link href="/vehicles" className="hover:text-gold">
              {t("catalog.breadcrumbVehicles")}
            </Link>{" "}
            / {vehicle.name}
          </p>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-3">{vehicle.tagline}</p>
              <h1 className="font-display uppercase text-4xl lg:text-6xl leading-[0.95]">
                {vehicle.name}
              </h1>
              <p className="mt-5 text-paper-dim leading-relaxed max-w-md">
                {vehicle.description}
              </p>

              <div className="mt-8 spec-plate spec-plate-rivet-bottom inline-block px-6 py-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-mute">
                  {t("detail.startingPrice")}
                </div>
                <div className="font-display text-3xl text-gold">
                  ${vehicle.priceFromUsd.toLocaleString()}*
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {vehicle.quickSpecs.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-xl">{s.value}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-mute mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/#contact" className="btn-gold">
                  {t("detail.requestPrice")}
                </Link>
                <a href="#test-drive" className="btn-outline">
                  {t("detail.bookTestDrive")}
                </a>
              </div>
            </div>

            <div className="relative h-72 lg:h-[26rem] bg-steel-2 border border-line flex items-center justify-center">
              <Image
                src={vehicle.heroImage}
                alt={vehicle.name}
                width={480}
                height={280}
                className="object-contain h-56 lg:h-72 w-auto"
                priority
              />
            </div>
          </div>
        </div>

        {/* Why this vehicle */}
        <div className="container-x mt-28">
          <p className="eyebrow mb-3">
            {t("detail.whyPrefix")} {brandName}
          </p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl max-w-xl">
            {t("detail.whyTitle")}
          </h2>
          <p className="mt-4 text-paper-dim max-w-lg">
            {t("detail.whySubtitle")}
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
            {vehicle.whyCards.map((c) => (
              <div key={c.title} className="bg-ink p-6 flex flex-col gap-3">
                <h3 className="font-display uppercase text-base">{c.title}</h3>
                <p className="text-sm text-paper-dim leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full spec sheet */}
        <div className="container-x mt-28">
          <p className="eyebrow mb-3">{t("detail.specs")}</p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl mb-10">
            {t("detail.specsTitle")}
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {vehicle.specs.map((group) => (
              <div key={group.group} className="spec-plate p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-gold mb-4">
                  {group.group}
                </h3>
                <dl className="flex flex-col divide-y divide-line">
                  {group.rows.map((row) => (
                    <div key={row.label} className="flex justify-between py-2.5 text-sm gap-4">
                      <dt className="text-mute">{row.label}</dt>
                      <dd className="text-paper text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="container-x mt-28">
          <p className="eyebrow mb-3">{t("detail.gallery")}</p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl mb-10">
            {t("detail.galleryTitle")}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vehicle.gallery.map((g) => (
              <div key={g.label} className="border border-line bg-steel-2">
                <div className="relative h-52 flex items-center justify-center">
                  <Image
                    src={g.src}
                    alt={g.label}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-mute px-4 py-3 border-t border-line">
                  {g.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trims / pricing */}
        <div className="container-x mt-28">
          <p className="eyebrow mb-3">{t("detail.pricing")}</p>
          <h2 className="font-display uppercase text-4xl lg:text-5xl max-w-xl">
            {t("detail.trimTitle")}
          </h2>
          <p className="mt-4 text-paper-dim max-w-lg">
            {t("detail.trimSubtitle")}
          </p>

          <div className="mt-10 grid lg:grid-cols-3 gap-6">
            {vehicle.trims.map((trim) => (
              <div
                key={trim.name}
                className={`relative border p-7 flex flex-col ${
                  trim.popular ? "border-gold bg-steel" : "border-line bg-steel/60"
                }`}
              >
                {trim.popular && (
                  <span className="absolute -top-3 left-7 bg-gold text-ink text-[10px] font-mono uppercase tracking-widest px-3 py-1">
                    {t("detail.mostPopular")}
                  </span>
                )}
                <h3 className="font-display uppercase text-2xl">{trim.name}</h3>
                <p className="text-sm text-paper-dim mt-1">{trim.tagline}</p>
                <div className="mt-5">
                  <div className="font-display text-3xl text-gold">
                    ${trim.priceUsd.toLocaleString()}
                  </div>
                  <div className="font-mono text-xs text-mute mt-1">{trim.priceSom}</div>
                </div>
                <ul className="mt-6 flex flex-col gap-2.5 text-sm text-paper-dim flex-1">
                  {trim.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-gold">—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#contact"
                  className={trim.popular ? "btn-gold justify-center mt-7" : "btn-outline justify-center mt-7"}
                >
                  {t("detail.select")} {trim.name}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Calculator */}
        <div className="container-x mt-28 max-w-2xl">
          <CreditCalculator vehiclePrice={vehicle.priceFromUsd} vehicleName={vehicle.name} />
        </div>

        {/* Test Drive Form */}
        <div id="test-drive" className="container-x mt-28 max-w-2xl scroll-mt-32">
          <p className="eyebrow mb-3">{t("detail.bookTestDrive")}</p>
          <h2 className="font-display uppercase text-3xl lg:text-4xl mb-6">
            {t("testdrive.title")}
          </h2>
          <TestDriveForm vehicleName={vehicle.name} />
        </div>

        {/* Reviews */}
        {vehicle.reviews && vehicle.reviews.length > 0 && (
          <div className="container-x mt-28 max-w-3xl">
            <ReviewsSection reviews={vehicle.reviews} vehicleName={vehicle.name} />
          </div>
        )}

        {/* CTA */}
        <div className="container-x mt-28">
          <div className="border border-line bg-steel/60 px-8 py-14 text-center">
            <h2 className="font-display uppercase text-3xl lg:text-4xl">
              {t("detail.ctaTitle")} {brandName}?
            </h2>
            <p className="mt-4 text-paper-dim max-w-lg mx-auto">
              {t("detail.ctaSubtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <a href="#test-drive" className="btn-gold">
                {t("detail.bookTestDrive")}
              </a>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
                {t("detail.callUs")}
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
