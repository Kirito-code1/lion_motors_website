"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Vehicle } from "@/lib/vehicles";
import { slugify } from "@/lib/slugify";

const CATEGORIES: Vehicle["category"][] = ["SUV", "Sedan", "Van", "Truck"];
const FUELS: Vehicle["fuel"][] = ["Petrol", "Diesel", "Electric"];
const TRANSMISSIONS: Vehicle["transmission"][] = ["Automatic", "Manual"];
const SPEC_GROUPS: Vehicle["specs"][number]["group"][] = [
  "Performance",
  "Dimensions",
  "Comfort & Safety",
];

function emptyVehicle(): Vehicle {
  return {
    slug: "",
    name: "",
    brand: "",
    category: "SUV",
    tagline: "",
    description: "",
    heroImage: "",
    priceFromUsd: 0,
    quickSpecs: [{ label: "", value: "" }],
    fuel: "Petrol",
    transmission: "Automatic",
    whyCards: [{ title: "", body: "" }],
    specs: SPEC_GROUPS.map((group) => ({ group, rows: [{ label: "", value: "" }] })),
    gallery: [{ src: "", label: "" }],
    trims: [{ name: "", tagline: "", priceUsd: 0, priceSom: "", features: [""] }],
  };
}

// --- small shared field styles -------------------------------------------
const inputCls =
  "w-full bg-steel-2 border border-line px-3 py-2.5 text-sm focus-ring focus:border-gold outline-none";
const labelCls = "font-mono text-[10px] uppercase tracking-widest text-mute";

// --- Image Upload Component ----------------------------------------------
function ImageUpload({
  value,
  onChange,
  placeholder = "https://…",
}: {
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      setError("Invalid file type. Allowed: JPEG, PNG, WebP, GIF");
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("File too large. Maximum size: 5MB");
      return;
    }

    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          className={`${inputCls} flex-1`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={uploading}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="btn-outline whitespace-nowrap disabled:opacity-50"
        >
          {uploading ? "…" : "Upload"}
        </button>
      </div>
      {error && <p className="text-xs text-rust">{error}</p>}
      {value && (
        <div className="relative w-full h-32 bg-steel-2 border border-line rounded overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-line bg-steel p-6">
      <h2 className="font-display uppercase text-lg">{title}</h2>
      {description && <p className="text-xs text-paper-dim mt-1">{description}</p>}
      <div className="mt-5 flex flex-col gap-4">{children}</div>
    </div>
  );
}

export default function VehicleForm({
  mode,
  initialVehicle,
}: {
  mode: "create" | "edit";
  initialVehicle?: Vehicle;
}) {
  const router = useRouter();
  const [vehicle, setVehicle] = useState<Vehicle>(initialVehicle ?? emptyVehicle());
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const originalSlug = initialVehicle?.slug;

  function update<K extends keyof Vehicle>(key: K, value: Vehicle[K]) {
    setVehicle((v) => ({ ...v, [key]: value }));
  }

  function handleNameChange(name: string) {
    setVehicle((v) => ({
      ...v,
      name,
      slug: slugTouched ? v.slug : slugify(name),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const url =
        mode === "create" ? "/api/admin/vehicles" : `/api/admin/vehicles/${originalSlug}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehicle),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      router.push("/admin/vehicles");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-4xl">
      {error && (
        <div className="border border-rust bg-rust/10 text-rust text-sm px-4 py-3">
          {error}
        </div>
      )}

      {/* Basic info */}
      <Section title="Basic Info">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Name</span>
            <input
              className={inputCls}
              value={vehicle.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Chevrolet Tracker"
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Slug (URL)</span>
            <input
              className={inputCls}
              value={vehicle.slug}
              onChange={(e) => {
                setSlugTouched(true);
                update("slug", slugify(e.target.value));
              }}
              placeholder="tracker"
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Brand</span>
            <input
              className={inputCls}
              value={vehicle.brand}
              onChange={(e) => update("brand", e.target.value)}
              placeholder="Chevrolet"
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Category</span>
            <select
              className={inputCls}
              value={vehicle.category}
              onChange={(e) => update("category", e.target.value as Vehicle["category"])}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Tagline</span>
            <input
              className={inputCls}
              value={vehicle.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              placeholder="Compact SUV"
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Starting Price (USD)</span>
            <input
              type="number"
              min={0}
              className={inputCls}
              value={vehicle.priceFromUsd}
              onChange={(e) => update("priceFromUsd", Number(e.target.value))}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Fuel</span>
            <select
              className={inputCls}
              value={vehicle.fuel}
              onChange={(e) => update("fuel", e.target.value as Vehicle["fuel"])}
            >
              {FUELS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelCls}>Transmission</span>
            <select
              className={inputCls}
              value={vehicle.transmission}
              onChange={(e) =>
                update("transmission", e.target.value as Vehicle["transmission"])
              }
            >
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Hero Image</span>
          <ImageUpload
            value={vehicle.heroImage}
            onChange={(url) => update("heroImage", url)}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Description</span>
          <textarea
            className={inputCls}
            rows={4}
            value={vehicle.description}
            onChange={(e) => update("description", e.target.value)}
            required
          />
        </label>
      </Section>

      {/* Quick specs */}
      <Section
        title="Quick Specs"
        description="Shown as the 4 highlight stats on the vehicle page (e.g. Power, Engine, Transmission, Drive)."
      >
        {vehicle.quickSpecs.map((spec, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3">
            <input
              className={inputCls}
              placeholder="Label (e.g. Power)"
              value={spec.label}
              onChange={(e) => {
                const next = [...vehicle.quickSpecs];
                next[i] = { ...next[i], label: e.target.value };
                update("quickSpecs", next);
              }}
            />
            <input
              className={inputCls}
              placeholder="Value (e.g. 132 HP)"
              value={spec.value}
              onChange={(e) => {
                const next = [...vehicle.quickSpecs];
                next[i] = { ...next[i], value: e.target.value };
                update("quickSpecs", next);
              }}
            />
            <RemoveButton
              onClick={() =>
                update(
                  "quickSpecs",
                  vehicle.quickSpecs.filter((_, idx) => idx !== i)
                )
              }
            />
          </div>
        ))}
        <AddButton
          label="+ Add Quick Spec"
          onClick={() => update("quickSpecs", [...vehicle.quickSpecs, { label: "", value: "" }])}
        />
      </Section>

      {/* Why cards */}
      <Section
        title="Why This Vehicle"
        description="The 4 highlight cards under 'Built for the Modern Driver'."
      >
        {vehicle.whyCards.map((card, i) => (
          <div key={i} className="border border-line p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className={labelCls}>Card {i + 1}</span>
              <RemoveButton
                onClick={() =>
                  update(
                    "whyCards",
                    vehicle.whyCards.filter((_, idx) => idx !== i)
                  )
                }
              />
            </div>
            <input
              className={inputCls}
              placeholder="Title"
              value={card.title}
              onChange={(e) => {
                const next = [...vehicle.whyCards];
                next[i] = { ...next[i], title: e.target.value };
                update("whyCards", next);
              }}
            />
            <textarea
              className={inputCls}
              rows={2}
              placeholder="Body text"
              value={card.body}
              onChange={(e) => {
                const next = [...vehicle.whyCards];
                next[i] = { ...next[i], body: e.target.value };
                update("whyCards", next);
              }}
            />
          </div>
        ))}
        <AddButton
          label="+ Add Card"
          onClick={() => update("whyCards", [...vehicle.whyCards, { title: "", body: "" }])}
        />
      </Section>

      {/* Full spec sheet */}
      <Section title="Full Specifications" description="Grouped technical spec sheet.">
        {vehicle.specs.map((group, gi) => (
          <div key={group.group} className="border border-line p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-gold mb-3">
              {group.group}
            </p>
            <div className="flex flex-col gap-3">
              {group.rows.map((row, ri) => (
                <div key={ri} className="grid grid-cols-[1fr_1fr_auto] gap-3">
                  <input
                    className={inputCls}
                    placeholder="Label (e.g. Engine)"
                    value={row.label}
                    onChange={(e) => {
                      const nextSpecs = vehicle.specs.map((g, idx) =>
                        idx !== gi
                          ? g
                          : {
                              ...g,
                              rows: g.rows.map((r, ridx) =>
                                ridx !== ri ? r : { ...r, label: e.target.value }
                              ),
                            }
                      );
                      update("specs", nextSpecs);
                    }}
                  />
                  <input
                    className={inputCls}
                    placeholder="Value"
                    value={row.value}
                    onChange={(e) => {
                      const nextSpecs = vehicle.specs.map((g, idx) =>
                        idx !== gi
                          ? g
                          : {
                              ...g,
                              rows: g.rows.map((r, ridx) =>
                                ridx !== ri ? r : { ...r, value: e.target.value }
                              ),
                            }
                      );
                      update("specs", nextSpecs);
                    }}
                  />
                  <RemoveButton
                    onClick={() => {
                      const nextSpecs = vehicle.specs.map((g, idx) =>
                        idx !== gi ? g : { ...g, rows: g.rows.filter((_, ridx) => ridx !== ri) }
                      );
                      update("specs", nextSpecs);
                    }}
                  />
                </div>
              ))}
            </div>
            <AddButton
              label={`+ Add Row to ${group.group}`}
              onClick={() => {
                const nextSpecs = vehicle.specs.map((g, idx) =>
                  idx !== gi ? g : { ...g, rows: [...g.rows, { label: "", value: "" }] }
                );
                update("specs", nextSpecs);
              }}
            />
          </div>
        ))}
      </Section>

      {/* Gallery */}
      <Section title="Gallery" description="Image URLs shown in the 'Every Angle' section.">
        {vehicle.gallery.map((item, i) => (
          <div key={i} className="border border-line p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className={labelCls}>Image {i + 1}</span>
              <RemoveButton
                onClick={() =>
                  update(
                    "gallery",
                    vehicle.gallery.filter((_, idx) => idx !== i)
                  )
                }
              />
            </div>
            <ImageUpload
              value={item.src}
              onChange={(url) => {
                const next = [...vehicle.gallery];
                next[i] = { ...next[i], src: url };
                update("gallery", next);
              }}
            />
            <input
              className={inputCls}
              placeholder="Label (e.g. Interior Cabin)"
              value={item.label}
              onChange={(e) => {
                const next = [...vehicle.gallery];
                next[i] = { ...next[i], label: e.target.value };
                update("gallery", next);
              }}
            />
          </div>
        ))}
        <AddButton
          label="+ Add Image"
          onClick={() => update("gallery", [...vehicle.gallery, { src: "", label: "" }])}
        />
      </Section>

      {/* Trims */}
      <Section title="Trims & Pricing" description="The configurable trim/pricing cards.">
        {vehicle.trims.map((trim, ti) => (
          <div key={ti} className="border border-line p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className={labelCls}>Trim {ti + 1}</span>
              <RemoveButton
                onClick={() =>
                  update(
                    "trims",
                    vehicle.trims.filter((_, idx) => idx !== ti)
                  )
                }
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                className={inputCls}
                placeholder="Name (e.g. LTZ)"
                value={trim.name}
                onChange={(e) => {
                  const next = [...vehicle.trims];
                  next[ti] = { ...next[ti], name: e.target.value };
                  update("trims", next);
                }}
              />
              <input
                className={inputCls}
                placeholder="Tagline"
                value={trim.tagline}
                onChange={(e) => {
                  const next = [...vehicle.trims];
                  next[ti] = { ...next[ti], tagline: e.target.value };
                  update("trims", next);
                }}
              />
              <input
                type="number"
                min={0}
                className={inputCls}
                placeholder="Price (USD)"
                value={trim.priceUsd}
                onChange={(e) => {
                  const next = [...vehicle.trims];
                  next[ti] = { ...next[ti], priceUsd: Number(e.target.value) };
                  update("trims", next);
                }}
              />
              <input
                className={inputCls}
                placeholder="Price (so'm), e.g. ≈ 234,500,000 so'm"
                value={trim.priceSom}
                onChange={(e) => {
                  const next = [...vehicle.trims];
                  next[ti] = { ...next[ti], priceSom: e.target.value };
                  update("trims", next);
                }}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-paper-dim">
              <input
                type="checkbox"
                checked={Boolean(trim.popular)}
                onChange={(e) => {
                  const next = [...vehicle.trims];
                  next[ti] = { ...next[ti], popular: e.target.checked };
                  update("trims", next);
                }}
              />
              Mark as &quot;Most Popular&quot;
            </label>

            <div>
              <span className={labelCls}>Features</span>
              <div className="mt-2 flex flex-col gap-2">
                {trim.features.map((feature, fi) => (
                  <div key={fi} className="grid grid-cols-[1fr_auto] gap-3">
                    <input
                      className={inputCls}
                      placeholder="Feature"
                      value={feature}
                      onChange={(e) => {
                        const next = [...vehicle.trims];
                        const features = [...next[ti].features];
                        features[fi] = e.target.value;
                        next[ti] = { ...next[ti], features };
                        update("trims", next);
                      }}
                    />
                    <RemoveButton
                      onClick={() => {
                        const next = [...vehicle.trims];
                        next[ti] = {
                          ...next[ti],
                          features: next[ti].features.filter((_, idx) => idx !== fi),
                        };
                        update("trims", next);
                      }}
                    />
                  </div>
                ))}
                <AddButton
                  label="+ Add Feature"
                  onClick={() => {
                    const next = [...vehicle.trims];
                    next[ti] = { ...next[ti], features: [...next[ti].features, ""] };
                    update("trims", next);
                  }}
                />
              </div>
            </div>
          </div>
        ))}
        <AddButton
          label="+ Add Trim"
          onClick={() =>
            update("trims", [
              ...vehicle.trims,
              { name: "", tagline: "", priceUsd: 0, priceSom: "", features: [""] },
            ])
          }
        />
      </Section>

      <div className="flex gap-4 sticky bottom-0 bg-ink py-4 border-t border-line">
        <button type="submit" disabled={submitting} className="btn-gold disabled:opacity-50">
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Create Vehicle"
              : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/vehicles")}
          className="btn-outline"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start text-sm font-medium text-gold hover:opacity-80 mt-1"
    >
      {label}
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Remove"
      className="px-3 text-mute hover:text-rust transition-colors"
    >
      ✕
    </button>
  );
}
