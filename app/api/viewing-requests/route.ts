import { NextRequest, NextResponse } from "next/server";
import { createViewingRequest } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.listingId || !body.name || !body.phone || !body.preferredDate) {
      return NextResponse.json(
        { error: "listingId, name, phone and preferredDate are required" },
        { status: 400 },
      );
    }
    const request = await createViewingRequest(body);
    return NextResponse.json({ request }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create viewing request" },
      { status: 400 },
    );
  }
}
