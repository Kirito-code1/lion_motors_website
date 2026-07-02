"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VehicleCard from "@/components/VehicleCard";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Vehicle } from "@/lib/vehicles";

const TYPES = ["All Types", "SUV", "Sedan", "Van", "Truck"];
const TRANSMISSIONS = ["All", "Automatic", "Manual"];
const FUELS = ["All", "Petrol", "Diesel", "Electric"];

export default function VehiclesCatalog({ vehicles }: { vehicles: Vehicle[] }) {
  const { t, lang } = useLanguage();
  const [type, setType] = useState("All Types");
  const [price, setPrice] = useState("All Prices");
  const [transmission, setTransmission] = useState("All");
  const [fuel, setFuel] = useState("All");

  const PRICE_RANGES = [
    "All Prices",
    t("catalog.under10"),
    t("catalog.price10to15"),
    t("catalog.price15to20"),
    t("catalog.over20"),
  ];

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (type !== "All Types" && v.category !== type) return false;
      if (transmission !== "All" && v.transmission !== transmission) return false;
      if (fuel !== "All" && v.fuel !== fuel) return false;
      if (!matchesPrice(v.priceFromUsd, price)) return false;
      return true;
    });
  }, [type, price, transmission, fuel, vehicles]);

  const reset = () => {
    setType("All Types");
    setPrice("All Prices");
    setTransmission("All");
    setFuel("All");
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-24">
        <div className="container-x">
          <p className="text-xs text-mute font-mono mb-4">
            <Link href="/" className="hover:text-gold">
              {t("catalog.breadcrumbHome")}
            </Link>{" "}
            / {t("catalog.breadcrumbVehicles")}
          </p>
          <h1 className="font-display uppercase text-4xl lg:text-5xl">{t("catalog.title")}</h1>
          <p className="mt-4 text-paper-dim max-w-xl leading-relaxed">
            {t("catalog.subtitle")}
          </p>

          <div className="mt-10 border border-line bg-steel p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Field label={t("catalog.type")} value={type} onChange={setType} options={TYPES} />
            <Field label={t("catalog.price")} value={price} onChange={setPrice} options={PRICE_RANGES} />
            <Field
              label={t("catalog.transmission")}
              value={transmission}
              onChange={setTransmission}
              options={TRANSMISSIONS}
            />
            <Field label={t("catalog.fuel")} value={fuel} onChange={setFuel} options={FUELS} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-sm text-mute">
              {t("catalog.showing")} <span className="text-paper">{filtered.length}</span> {t("catalog.of")}{" "}
              <span className="text-paper">{vehicles.length}</span> {t("catalog.vehicles")}
            </p>
            <button onClick={reset} className="btn-outline text-sm py-2 px-4">
              {t("catalog.reset")}
            </button>
          </div>

          <div className="mt-8">
            {filtered.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((v) => (
                  <VehicleCard key={v.slug} vehicle={v} />
                ))}
              </div>
            ) : (
              <div className="border border-line py-20 text-center">
                <p className="font-display uppercase text-2xl">{t("catalog.noResults")}</p>
                <p className="text-paper-dim mt-2">
                  {t("catalog.noResultsBody")}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function matchesPrice(price: number, range: string) {
  switch (range) {
    case "Under $10,000":
    case "До $10,000":
    case "$10,000 gacha":
      return price < 10000;
    case "$10,000 - $15,000":
      return price >= 10000 && price <= 15000;
    case "$15,000 - $20,000":
      return price > 15000 && price <= 20000;
    case "Over $20,000":
    case "Свыше $20,000":
    case "$20,000 dan yuqori":
      return price > 20000;
    default:
      return true;
  }
}

function Field({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-widest text-mute">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-steel-2 border border-line px-3 py-2.5 text-sm focus-ring focus:border-gold outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-steel-2">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
