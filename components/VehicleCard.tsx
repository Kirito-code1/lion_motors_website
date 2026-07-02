"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Vehicle } from "@/lib/vehicles";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { t } = useLanguage();

  function toggleCompare(e: React.MouseEvent) {
    e.preventDefault();
    let current: string[] = [];
    try {
      current = JSON.parse(localStorage.getItem("compareList") || "[]");
    } catch {}
    
    if (current.includes(vehicle.slug)) {
      current = current.filter((s) => s !== vehicle.slug);
    } else {
      if (current.length >= 3) {
        alert("Максимум 3 автомобиля для сравнения");
        return;
      }
      current.push(vehicle.slug);
    }
    localStorage.setItem("compareList", JSON.stringify(current));
    window.dispatchEvent(new Event("storage"));
  }

  const isInCompare = (() => {
    if (typeof window === "undefined") return false;
    try {
      return JSON.parse(localStorage.getItem("compareList") || "[]").includes(vehicle.slug);
    } catch {
      return false;
    }
  })();

  return (
    <div className="group border border-line bg-steel flex flex-col h-full">
      <div className="relative h-56 flex items-center justify-center bg-steel-2 overflow-hidden">
        <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest text-mute z-10">
          {vehicle.tagline}
        </span>
        <button
          onClick={toggleCompare}
          className={`absolute top-3 right-3 px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-colors z-10 ${
            isInCompare
              ? "bg-gold text-ink border-gold"
              : "bg-ink/80 text-mute border-line hover:text-gold"
          }`}
        >
          {isInCompare ? "✓ Сравн." : "Сравн."}
        </button>
        <Image
          src={vehicle.heroImage}
          alt={vehicle.name}
          width={340}
          height={200}
          className="object-contain h-44 w-auto transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-2xl uppercase">{vehicle.name}</h3>
        <p className="mt-3 text-sm text-paper-dim leading-relaxed line-clamp-4">
          {vehicle.description}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-y-2 gap-x-4 font-mono text-xs">
          {vehicle.quickSpecs.map((spec) => (
            <div key={spec.label}>
              <span className="text-mute uppercase">{spec.label} </span>
              <span className="text-paper">{spec.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:gap-3 transition-all focus-ring"
          >
            {t("card.viewSpecs")}
          </Link>
        </div>
      </div>
    </div>
  );
}
