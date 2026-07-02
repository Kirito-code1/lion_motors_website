import { NextRequest, NextResponse } from "next/server";
import { createVehicle, getVehicles } from "@/lib/vehicles";
import { validateVehicle } from "@/lib/validateVehicle";

export async function GET() {
  return NextResponse.json({ vehicles: getVehicles() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const vehicle = validateVehicle(body);
    createVehicle(vehicle);
    return NextResponse.json({ vehicle }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create vehicle.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
