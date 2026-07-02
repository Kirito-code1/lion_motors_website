import fs from "fs";
import path from "path";

export type Trim = {
  name: string;
  tagline: string;
  priceUsd: number;
  priceSom: string;
  features: string[];
  popular?: boolean;
};

export type GalleryItem = {
  src: string;
  label: string;
};

export type Review = {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
};

export type Vehicle = {
  slug: string;
  name: string;
  brand: string;
  category: "SUV" | "Sedan" | "Van" | "Truck";
  tagline: string;
  description: string;
  heroImage: string;
  priceFromUsd: number;
  quickSpecs: { label: string; value: string }[];
  fuel: "Petrol" | "Diesel" | "Electric";
  transmission: "Automatic" | "Manual";
  whyCards: { title: string; body: string }[];
  specs: {
    group: "Performance" | "Dimensions" | "Comfort & Safety";
    rows: { label: string; value: string }[];
  }[];
  gallery: GalleryItem[];
  trims: Trim[];
  reviews?: Review[];
};

// NOTE: This file uses Node's `fs`/`path` modules, so it can only be
// imported from Server Components, Route Handlers, or Server Actions —
// never from a file marked "use client".
const DATA_FILE = path.join(process.cwd(), "data", "vehicles.json");

function readFile(): Vehicle[] {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Vehicle[];
}

function writeFile(vehicles: Vehicle[]) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(vehicles, null, 2) + "\n", "utf-8");
}

/** Always reads fresh from disk, so admin edits show up immediately. */
export function getVehicles(): Vehicle[] {
  return readFile();
}

export function getVehicle(slug: string): Vehicle | undefined {
  return readFile().find((v) => v.slug === slug);
}

export function createVehicle(vehicle: Vehicle): Vehicle {
  const vehicles = readFile();
  if (vehicles.some((v) => v.slug === vehicle.slug)) {
    throw new Error(`Vehicle with slug "${vehicle.slug}" already exists.`);
  }
  vehicles.push(vehicle);
  writeFile(vehicles);
  return vehicle;
}

export function updateVehicle(slug: string, updated: Vehicle): Vehicle {
  const vehicles = readFile();
  const index = vehicles.findIndex((v) => v.slug === slug);
  if (index === -1) {
    throw new Error(`Vehicle with slug "${slug}" not found.`);
  }
  if (updated.slug !== slug && vehicles.some((v) => v.slug === updated.slug)) {
    throw new Error(`Vehicle with slug "${updated.slug}" already exists.`);
  }
  vehicles[index] = updated;
  writeFile(vehicles);
  return updated;
}

export function deleteVehicle(slug: string): void {
  const vehicles = readFile();
  const next = vehicles.filter((v) => v.slug !== slug);
  if (next.length === vehicles.length) {
    throw new Error(`Vehicle with slug "${slug}" not found.`);
  }
  writeFile(next);
}
