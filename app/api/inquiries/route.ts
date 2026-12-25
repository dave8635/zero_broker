import { NextRequest, NextResponse } from "next/server";
import { createInquiry } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.listingId || !body.name || !body.phone || !body.message) {
      return NextResponse.json(
        { error: "listingId, name, phone and message are required" },
        { status: 400 },
      );
    }
    const inquiry = await createInquiry(body);
    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to send inquiry" },
      { status: 400 },
    );
  }
}
