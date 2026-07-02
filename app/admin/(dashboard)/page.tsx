import Link from "next/link";
import { getVehicles } from "@/lib/vehicles";
import { getLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const vehicles = getVehicles();
  const leads = getLeads();
  const categories = new Set(vehicles.map((v) => v.category));

  return (
    <div>
      <p className="eyebrow mb-2">Overview</p>
      <h1 className="font-display uppercase text-3xl lg:text-4xl">Dashboard</h1>

      <div className="mt-8 grid sm:grid-cols-4 gap-4">
        <div className="spec-plate p-6">
          <div className="font-display text-4xl text-gold">{vehicles.length}</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-mute mt-2">
            Total Vehicles
          </div>
        </div>
        <div className="spec-plate p-6">
          <div className="font-display text-4xl text-gold">{categories.size}</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-mute mt-2">
            Categories
          </div>
        </div>
        <div className="spec-plate p-6">
          <div className="font-display text-4xl text-gold">{leads.length}</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-mute mt-2">
            Total Leads
          </div>
        </div>
        <Link href="/admin/leads" className="spec-plate p-6 hover:bg-steel-2 transition-colors">
          <div className="font-display text-4xl text-gold">📊</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-mute mt-2">
            View Leads →
          </div>
        </Link>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="font-display uppercase text-xl">Vehicles</h2>
        <Link href="/admin/vehicles" className="text-sm font-medium text-gold hover:opacity-80">
          Manage all →
        </Link>
      </div>

      <div className="mt-4 border border-line divide-y divide-line">
        {vehicles.length === 0 && (
          <p className="p-6 text-sm text-paper-dim">No vehicles yet.</p>
        )}
        {vehicles.map((v) => (
          <Link
            key={v.slug}
            href={`/admin/vehicles/${v.slug}`}
            className="flex items-center justify-between px-6 py-4 hover:bg-steel-2 transition-colors"
          >
            <div>
              <p className="font-medium">{v.name}</p>
              <p className="text-xs text-mute font-mono mt-0.5">{v.category} · /{v.slug}</p>
            </div>
            <p className="font-display text-gold">${v.priceFromUsd.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
