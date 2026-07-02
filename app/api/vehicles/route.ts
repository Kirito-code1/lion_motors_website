import { NextResponse } from "next/server";
import { getVehicles } from "@/lib/vehicles";

export async function GET() {
  const vehicles = getVehicles();
  return NextResponse.json(vehicles);
}
