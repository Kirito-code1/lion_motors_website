import type { Vehicle } from "@/lib/vehicles";

const CATEGORIES = ["SUV", "Sedan", "Van", "Truck"];
const FUELS = ["Petrol", "Diesel", "Electric"];
const TRANSMISSIONS = ["Automatic", "Manual"];

/**
 * Validates and normalizes an unknown payload into a Vehicle object.
 * Throws an Error with a human-readable message on the first problem found.
 */
export function validateVehicle(input: unknown): Vehicle {
  if (!input || typeof input !== "object") {
    throw new Error("Vehicle payload must be an object.");
  }
  const v = input as Record<string, unknown>;

  const requireString = (key: string): string => {
    const val = v[key];
    if (typeof val !== "string" || val.trim().length === 0) {
      throw new Error(`Field "${key}" is required.`);
    }
    return val.trim();
  };

  const requireNumber = (key: string): number => {
    const val = v[key];
    const num = typeof val === "string" ? Number(val) : val;
    if (typeof num !== "number" || !Number.isFinite(num)) {
      throw new Error(`Field "${key}" must be a number.`);
    }
    return num;
  };

  const slug = requireString("slug").toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error('Slug may only contain lowercase letters, numbers and "-".');
  }

  const category = requireString("category");
  if (!CATEGORIES.includes(category)) {
    throw new Error(`Category must be one of: ${CATEGORIES.join(", ")}.`);
  }

  const fuel = requireString("fuel");
  if (!FUELS.includes(fuel)) {
    throw new Error(`Fuel must be one of: ${FUELS.join(", ")}.`);
  }

  const transmission = requireString("transmission");
  if (!TRANSMISSIONS.includes(transmission)) {
    throw new Error(`Transmission must be one of: ${TRANSMISSIONS.join(", ")}.`);
  }

  const quickSpecs = Array.isArray(v.quickSpecs) ? v.quickSpecs : [];
  const whyCards = Array.isArray(v.whyCards) ? v.whyCards : [];
  const specs = Array.isArray(v.specs) ? v.specs : [];
  const gallery = Array.isArray(v.gallery) ? v.gallery : [];
  const trims = Array.isArray(v.trims) ? v.trims : [];

  const vehicle: Vehicle = {
    slug,
    name: requireString("name"),
    brand: requireString("brand"),
    category: category as Vehicle["category"],
    tagline: requireString("tagline"),
    description: requireString("description"),
    heroImage: requireString("heroImage"),
    priceFromUsd: requireNumber("priceFromUsd"),
    fuel: fuel as Vehicle["fuel"],
    transmission: transmission as Vehicle["transmission"],
    quickSpecs: quickSpecs.map((s) => ({
      label: String((s as { label?: unknown })?.label ?? ""),
      value: String((s as { value?: unknown })?.value ?? ""),
    })),
    whyCards: whyCards.map((c) => ({
      title: String((c as { title?: unknown })?.title ?? ""),
      body: String((c as { body?: unknown })?.body ?? ""),
    })),
    specs: specs.map((group) => {
      const g = group as { group?: unknown; rows?: unknown };
      const rows = Array.isArray(g.rows) ? g.rows : [];
      return {
        group: String(g.group ?? "") as Vehicle["specs"][number]["group"],
        rows: rows.map((r) => ({
          label: String((r as { label?: unknown })?.label ?? ""),
          value: String((r as { value?: unknown })?.value ?? ""),
        })),
      };
    }),
    gallery: gallery.map((g) => ({
      src: String((g as { src?: unknown })?.src ?? ""),
      label: String((g as { label?: unknown })?.label ?? ""),
    })),
    trims: trims.map((t) => {
      const trim = t as {
        name?: unknown;
        tagline?: unknown;
        priceUsd?: unknown;
        priceSom?: unknown;
        features?: unknown;
        popular?: unknown;
      };
      return {
        name: String(trim.name ?? ""),
        tagline: String(trim.tagline ?? ""),
        priceUsd: Number(trim.priceUsd) || 0,
        priceSom: String(trim.priceSom ?? ""),
        features: Array.isArray(trim.features) ? trim.features.map(String) : [],
        popular: Boolean(trim.popular) || undefined,
      };
    }),
  };

  return vehicle;
}
