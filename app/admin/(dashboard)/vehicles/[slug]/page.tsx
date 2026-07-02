import { notFound } from "next/navigation";
import { getVehicle } from "@/lib/vehicles";
import VehicleForm from "@/components/admin/VehicleForm";

export const dynamic = "force-dynamic";

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  return (
    <div>
      <p className="eyebrow mb-2">Inventory</p>
      <h1 className="font-display uppercase text-3xl lg:text-4xl mb-8">
        Edit {vehicle.name}
      </h1>
      <VehicleForm mode="edit" initialVehicle={vehicle} />
    </div>
  );
}
