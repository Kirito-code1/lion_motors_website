"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Vehicle } from "@/lib/vehicles";

export default function VehiclesTable({ vehicles }: { vehicles: Vehicle[] }) {
  const router = useRouter();
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete(slug: string, name: string) {
    if (!window.confirm(`Delete "${name}"? This can't be undone.`)) return;
    setError(null);
    setDeletingSlug(slug);
    try {
      const res = await fetch(`/api/admin/vehicles/${slug}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to delete vehicle.");
        return;
      }
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setDeletingSlug(null);
    }
  }

  return (
    <div>
      {error && <p className="mb-4 text-sm text-rust">{error}</p>}

      <div className="border border-line overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line bg-steel text-left">
              <th className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-mute">
                Vehicle
              </th>
              <th className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-mute">
                Category
              </th>
              <th className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-mute">
                Price
              </th>
              <th className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-mute text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {vehicles.map((v) => (
              <tr key={v.slug} className="hover:bg-steel-2/60 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-medium">{v.name}</p>
                  <p className="text-xs text-mute font-mono mt-0.5">/vehicles/{v.slug}</p>
                </td>
                <td className="px-5 py-4 text-paper-dim">{v.category}</td>
                <td className="px-5 py-4 font-display text-gold">
                  ${v.priceFromUsd.toLocaleString()}
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/admin/vehicles/${v.slug}`}
                      className="text-sm font-medium text-gold hover:opacity-80"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(v.slug, v.name)}
                      disabled={deletingSlug === v.slug}
                      className="text-sm font-medium text-rust hover:opacity-80 disabled:opacity-50"
                    >
                      {deletingSlug === v.slug ? "Deleting…" : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {vehicles.length === 0 && (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-paper-dim">
                  No vehicles yet — add your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
