import Link from "next/link";
import { getVehicles } from "@/lib/vehicles";
import VehiclesTable from "@/components/admin/VehiclesTable";

export const dynamic = "force-dynamic";

export default function AdminVehiclesPage() {
  const vehicles = getVehicles();

  return (
    <div>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-2">Inventory</p>
          <h1 className="font-display uppercase text-3xl lg:text-4xl">Vehicles</h1>
        </div>
        <Link href="/admin/vehicles/new" className="btn-gold">
          + Add Vehicle
        </Link>
      </div>

      <div className="mt-8">
        <VehiclesTable vehicles={vehicles} />
      </div>
    </div>
  );
}
