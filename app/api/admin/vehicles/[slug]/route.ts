import { NextRequest, NextResponse } from "next/server";
import { deleteVehicle, getVehicle, updateVehicle } from "@/lib/vehicles";
import { validateVehicle } from "@/lib/validateVehicle";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) {
    return NextResponse.json({ error: "Vehicle not found." }, { status: 404 });
  }
  return NextResponse.json({ vehicle });
}

export async function PUT(request: NextRequest, { params }: Params) {
  const { slug } = await params;
  try {
    const body = await request.json();
    const vehicle = validateVehicle(body);
    const updated = updateVehicle(slug, vehicle);
    return NextResponse.json({ vehicle: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update vehicle.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const { slug } = await params;
  try {
    deleteVehicle(slug);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete vehicle.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
