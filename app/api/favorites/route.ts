import { NextRequest, NextResponse } from "next/server";
import { getFavorites, toggleFavorite } from "@/lib/data";

export async function GET() {
  const listings = await getFavorites();
  return NextResponse.json({ listings, count: listings.length });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.listingId) {
      return NextResponse.json({ error: "listingId is required" }, { status: 400 });
    }
    const result = await toggleFavorite(body.listingId);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update favorite" },
      { status: 400 },
    );
  }
}
