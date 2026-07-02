"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Vehicle } from "@/lib/vehicles";

export default function ComparePage() {
  const { t } = useLanguage();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Fetch vehicles from API (can't use getVehicles directly in client component)
    fetch("/api/vehicles")
      .then((res) => res.json())
      .then((allVehicles: Vehicle[]) => {
        setVehicles(allVehicles);

        const stored = localStorage.getItem("compareList");
        if (stored) {
          try {
            const slugs = JSON.parse(stored) as string[];
            const valid = slugs.filter((s) => allVehicles.some((v: Vehicle) => v.slug === s));
            setSelectedSlugs(valid);
          } catch {
            setSelectedSlugs([]);
          }
        }
        setMounted(true);
      });
  }, []);

  const selectedVehicles = selectedSlugs
    .map((slug) => vehicles.find((v) => v.slug === slug))
    .filter(Boolean) as Vehicle[];

  function removeFromCompare(slug: string) {
    const updated = selectedSlugs.filter((s) => s !== slug);
    setSelectedSlugs(updated);
    localStorage.setItem("compareList", JSON.stringify(updated));
  }

  function addVehicle(slug: string) {
    if (selectedSlugs.includes(slug)) return;
    if (selectedSlugs.length >= 3) return;
    const updated = [...selectedSlugs, slug];
    setSelectedSlugs(updated);
    localStorage.setItem("compareList", JSON.stringify(updated));
  }

  if (!mounted) return null;

  return (
    <>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-x">
          <p className="eyebrow mb-3">{t("compare.eyebrow")}</p>
          <h1 className="font-display uppercase text-4xl lg:text-6xl mb-4">
            {t("compare.title")}
          </h1>
          <p className="text-paper-dim max-w-lg mb-10">
            {t("compare.subtitle")}
          </p>

          {selectedVehicles.length === 0 ? (
            <div className="border border-line bg-steel/40 p-12 text-center">
              <p className="text-paper-dim text-lg mb-4">{t("compare.empty")}</p>
              <Link href="/vehicles" className="btn-gold">
                {t("compare.browseVehicles")}
              </Link>
            </div>
          ) : (
            <>
              {/* Vehicle selector dropdown */}
              {selectedSlugs.length < 3 && (
                <div className="mb-8">
                  <label className="flex flex-col gap-2 max-w-xs">
                    <span className="text-xs text-mute uppercase tracking-wider">
                      {t("compare.addVehicle")}
                    </span>
                    <select
                      value=""
                      onChange={(e) => e.target.value && addVehicle(e.target.value)}
                      className="bg-steel-2 border border-line px-4 py-3 text-sm text-paper outline-none focus:border-gold"
                    >
                      <option value="">{t("compare.selectVehicle")}</option>
                      {vehicles
                        .filter((v) => !selectedSlugs.includes(v.slug))
                        .map((v) => (
                          <option key={v.slug} value={v.slug} className="bg-steel-2">
                            {v.name}
                          </option>
                        ))}
                    </select>
                  </label>
                </div>
              )}

              {/* Comparison table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  {/* Vehicle headers */}
                  <thead>
                    <tr>
                      <th className="w-48 p-4 text-left align-bottom">
                        <span className="text-xs text-mute uppercase tracking-wider">
                          {t("compare.specification")}
                        </span>
                      </th>
                      {selectedVehicles.map((v) => (
                        <th key={v.slug} className="p-4 text-left align-bottom min-w-[200px]">
                          <div className="relative">
                            <button
                              onClick={() => removeFromCompare(v.slug)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-rust text-white rounded-full flex items-center justify-center text-sm hover:bg-red-700 z-10"
                            >
                              ×
                            </button>
                            <div className="relative h-24 mb-3 bg-steel-2 border border-line flex items-center justify-center">
                              <Image
                                src={v.heroImage}
                                alt={v.name}
                                width={160}
                                height={90}
                                className="object-contain h-20 w-auto"
                              />
                            </div>
                            <Link
                              href={`/vehicles/${v.slug}`}
                              className="font-display uppercase text-lg hover:text-gold"
                            >
                              {v.name}
                            </Link>
                            <p className="text-xs text-mute mt-1">{v.tagline}</p>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Spec rows */}
                  <tbody>
                    {/* Price */}
                    <tr className="border-t border-line bg-steel/30">
                      <td className="p-4 text-sm text-gold uppercase tracking-wider font-mono">
                        {t("compare.price")}
                      </td>
                      {selectedVehicles.map((v) => (
                        <td key={v.slug} className="p-4">
                          <span className="font-display text-lg text-gold">
                            ${v.priceFromUsd.toLocaleString()}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Quick specs */}
                    {selectedVehicles[0]?.quickSpecs.map((spec, i) => (
                      <tr key={`qs-${i}`} className="border-t border-line">
                        <td className="p-4 text-sm text-mute uppercase tracking-wider">
                          {spec.label}
                        </td>
                        {selectedVehicles.map((v) => {
                          const value = v.quickSpecs.find((s) => s.label === spec.label);
                          return (
                            <td key={v.slug} className="p-4 text-sm text-paper">
                              {value?.value || "—"}
                            </td>
                          );
                        })}
                      </tr>
                    ))}

                    {/* Category */}
                    <tr className="border-t border-line">
                      <td className="p-4 text-sm text-mute uppercase tracking-wider">
                        {t("compare.category")}
                      </td>
                      {selectedVehicles.map((v) => (
                        <td key={v.slug} className="p-4 text-sm text-paper">
                          {v.category}
                        </td>
                      ))}
                    </tr>

                    {/* Fuel */}
                    <tr className="border-t border-line">
                      <td className="p-4 text-sm text-mute uppercase tracking-wider">
                        {t("compare.fuel")}
                      </td>
                      {selectedVehicles.map((v) => (
                        <td key={v.slug} className="p-4 text-sm text-paper">
                          {v.fuel}
                        </td>
                      ))}
                    </tr>

                    {/* Transmission */}
                    <tr className="border-t border-line">
                      <td className="p-4 text-sm text-mute uppercase tracking-wider">
                        {t("compare.transmission")}
                      </td>
                      {selectedVehicles.map((v) => (
                        <td key={v.slug} className="p-4 text-sm text-paper">
                          {v.transmission}
                        </td>
                      ))}
                    </tr>

                    {/* Full specs by group */}
                    {selectedVehicles[0]?.specs.map((specGroup, gi) => (
                      <SpecGroupRows
                        key={`group-${gi}`}
                        specGroup={specGroup}
                        selectedVehicles={selectedVehicles}
                      />
                    ))}

                    {/* CTA row */}
                    <tr className="border-t border-line">
                      <td className="p-4"></td>
                      {selectedVehicles.map((v) => (
                        <td key={v.slug} className="p-4">
                          <Link
                            href={`/vehicles/${v.slug}`}
                            className="btn-outline text-sm w-full justify-center"
                          >
                            {t("compare.viewDetails")}
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

/** Renders a group header row + one row per spec in that group */
function SpecGroupRows({
  specGroup,
  selectedVehicles,
}: {
  specGroup: Vehicle["specs"][number];
  selectedVehicles: Vehicle[];
}) {
  return (
    <>
      <tr className="border-t-2 border-line bg-steel/20">
        <td colSpan={selectedVehicles.length + 1} className="p-4">
          <span className="font-mono text-xs uppercase tracking-widest text-gold">
            {specGroup.group}
          </span>
        </td>
      </tr>
      {specGroup.rows.map((row, ri) => (
        <tr key={`spec-${ri}`} className="border-t border-line">
          <td className="p-4 text-xs text-mute uppercase tracking-wider">
            {row.label}
          </td>
          {selectedVehicles.map((v) => {
            const group = v.specs.find((s) => s.group === specGroup.group);
            const value = group?.rows.find((r) => r.label === row.label);
            return (
              <td key={v.slug} className="p-4 text-sm text-paper">
                {value?.value || "—"}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
