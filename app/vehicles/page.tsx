import { getVehicles } from "@/lib/vehicles";
import VehiclesCatalog from "@/components/VehiclesCatalog";

// Vehicle data can change via the admin panel, so always render fresh.
export const dynamic = "force-dynamic";

export default function VehiclesPage() {
  const vehicles = getVehicles();
  return <VehiclesCatalog vehicles={vehicles} />;
}
