import VehicleForm from "@/components/admin/VehicleForm";

export default function NewVehiclePage() {
  return (
    <div>
      <p className="eyebrow mb-2">Inventory</p>
      <h1 className="font-display uppercase text-3xl lg:text-4xl mb-8">Add Vehicle</h1>
      <VehicleForm mode="create" />
    </div>
  );
}
