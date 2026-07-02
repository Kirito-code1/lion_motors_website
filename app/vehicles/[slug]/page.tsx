import { notFound } from "next/navigation";
import { getVehicle } from "@/lib/vehicles";
import VehicleDetail from "@/components/VehicleDetail";

// Vehicle data can change via the admin panel, so always render fresh
// (this also means newly added vehicles work without a rebuild).
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  return { title: vehicle ? `${vehicle.name} — Lion Motors` : "Vehicle — Lion Motors" };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  return <VehicleDetail vehicle={vehicle} />;
}
