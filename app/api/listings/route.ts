import { NextRequest, NextResponse } from "next/server";
import { createListing, getListings } from "@/lib/data";
import type { ListingFilters } from "@/lib/types";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const filters: ListingFilters = {
    q: sp.get("q") ?? undefined,
    area: sp.get("area") ?? undefined,
    maxPrice: sp.get("maxPrice") ? Number(sp.get("maxPrice")) : undefined,
    minPrice: sp.get("minPrice") ? Number(sp.get("minPrice")) : undefined,
    bedrooms: sp.get("bedrooms") ? Number(sp.get("bedrooms")) : undefined,
    type: sp.get("type") ?? undefined,
    furnished: sp.get("furnished") === "1",
    sort: (sp.get("sort") as ListingFilters["sort"]) ?? "newest",
  };
  const listings = await getListings(filters);
  return NextResponse.json({ listings, count: listings.length });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title || !body.priceEtb || !body.area) {
      return NextResponse.json(
        { error: "title, area and priceEtb are required" },
        { status: 400 },
      );
    }
    const listing = await createListing(body);
    return NextResponse.json({ listing }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create listing" },
      { status: 400 },
    );
  }
}
