import Link from "next/link";
import { getVehicles } from "@/lib/vehicles";
import VehicleCard from "./VehicleCard";
import { FeaturedVehiclesClient } from "./FeaturedVehiclesClient";

export default function FeaturedVehicles() {
  const vehicles = getVehicles();

  return (
    <section className="py-24 lg:py-32 border-t border-line">
      <div className="container-x">
        <FeaturedVehiclesClient>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </FeaturedVehiclesClient>
      </div>
    </section>
  );
}
