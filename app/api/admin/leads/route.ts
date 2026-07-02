import { NextRequest, NextResponse } from "next/server";
import { getLeads } from "@/lib/leads";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  // Check auth using verifySessionToken (same as proxy.ts)
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const valid = await verifySessionToken(token);
  
  // Debug logging
  console.log("=== /api/admin/leads ===");
  console.log("Token exists:", !!token);
  console.log("Token valid:", valid);
  
  if (!valid) {
    console.log("Unauthorized");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  console.log("Authorized - returning leads");
  const leads = getLeads();
  console.log("Leads count:", leads.length);
  return NextResponse.json(leads);
}
