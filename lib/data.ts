import { getSupabase } from "./supabase";
import { seedListings } from "./seed";
import type { Inquiry, Listing, ListingFilters, ViewingRequest } from "./types";

/**
 * Data layer. Reads/writes Supabase when configured, otherwise falls back
 * to in-memory seed data so the site runs immediately after cloning.
 * In-memory writes (viewing requests, inquiries, favorites, new listings)
 * persist for the life of the server process in demo mode.
 */

const demoListings: Listing[] = [...seedListings];
const demoViewingRequests: ViewingRequest[] = [];
const demoInquiries: Inquiry[] = [];
const demoFavorites = new Set<string>();

function applyFilters(listings: Listing[], f: ListingFilters): Listing[] {
  let out = listings.filter((l) => {
    if (f.q) {
      const q = f.q.toLowerCase();
      const hay = `${l.title} ${l.area} ${l.subcity} ${l.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.area && l.area !== f.area) return false;
    if (f.maxPrice && l.priceEtb > f.maxPrice) return false;
    if (f.minPrice && l.priceEtb < f.minPrice) return false;
    if (f.bedrooms !== undefined && l.bedrooms < f.bedrooms) return false;
    if (f.type && l.type !== f.type) return false;
    if (f.furnished && !l.furnished) return false;
    return true;
  });
  switch (f.sort) {
    case "price_asc": out = out.sort((a, b) => a.priceEtb - b.priceEtb); break;
    case "price_desc": out = out.sort((a, b) => b.priceEtb - a.priceEtb); break;
    case "bedrooms": out = out.sort((a, b) => b.bedrooms - a.bedrooms); break;
    default: out = out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return out;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function rowToListing(row: any): Listing {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    area: row.area,
    subcity: row.subcity ?? "",
    priceEtb: row.price_etb,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    sizeSqm: row.size_sqm ?? 0,
    type: row.type,
    furnished: row.furnished,
    amenities: row.amenities ?? [],
    images: (row.property_images ?? []).map((i: any) => i.url),
    owner: {
      id: row.owner_id,
      name: row.profiles?.full_name ?? "Verified owner",
      role: row.profiles?.role ?? "owner",
      verified: row.profiles?.is_verified ?? false,
      phone: row.profiles?.phone ?? undefined,
      joinedAt: row.profiles?.created_at ?? row.created_at,
    },
    availableFrom: row.available_from ?? row.created_at,
    featured: row.featured ?? false,
    createdAt: row.created_at,
  };
}

const LISTING_SELECT =
  "*, property_images(url, sort_order), profiles:owner_id(full_name, role, is_verified, phone, created_at)";

export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("properties")
      .select(LISTING_SELECT)
      .eq("status", "published")
      .order("created_at", { ascending: false });
    if (!error && data) return applyFilters(data.map(rowToListing), filters);
  }
  return applyFilters([...demoListings], filters);
}

export async function getListing(id: string): Promise<Listing | null> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("properties")
      .select(LISTING_SELECT)
      .eq("id", id)
      .single();
    if (!error && data) return rowToListing(data);
  }
  return demoListings.find((l) => l.id === id) ?? null;
}

export async function createListing(input: Partial<Listing>): Promise<Listing> {
  const supabase = getSupabase();
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) throw new Error("Sign in to list a property.");
    const { data, error } = await supabase
      .from("properties")
      .insert({
        owner_id: auth.user.id,
        title: input.title,
        description: input.description,
        area: input.area,
        subcity: input.subcity,
        price_etb: input.priceEtb,
        bedrooms: input.bedrooms,
        bathrooms: input.bathrooms,
        size_sqm: input.sizeSqm,
        type: input.type,
        furnished: input.furnished,
        amenities: input.amenities ?? [],
        available_from: input.availableFrom,
        status: "pending_verification",
      })
      .select(LISTING_SELECT)
      .single();
    if (error) throw new Error(error.message);
    if (input.images?.length) {
      await supabase.from("property_images").insert(
        input.images.map((url, i) => ({ property_id: data.id, url, sort_order: i })),
      );
    }
    return rowToListing(data);
  }
  const listing: Listing = {
    id: `listing-${Date.now()}`,
    title: input.title ?? "Untitled listing",
    description: input.description ?? "",
    area: input.area ?? "Bole",
    subcity: input.subcity ?? "",
    priceEtb: input.priceEtb ?? 0,
    bedrooms: input.bedrooms ?? 1,
    bathrooms: input.bathrooms ?? 1,
    sizeSqm: input.sizeSqm ?? 0,
    type: input.type ?? "apartment",
    furnished: input.furnished ?? false,
    amenities: input.amenities ?? [],
    images: input.images?.length
      ? input.images
      : ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"],
    owner: input.owner ?? {
      id: "demo-owner", name: "You (demo)", role: "owner",
      verified: false, joinedAt: new Date().toISOString(),
    },
    availableFrom: input.availableFrom ?? new Date().toISOString().slice(0, 10),
    createdAt: new Date().toISOString(),
  };
  demoListings.unshift(listing);
  return listing;
}

export async function updateListing(id: string, patch: Partial<Listing>): Promise<Listing | null> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("properties")
      .update({
        title: patch.title, description: patch.description,
        price_etb: patch.priceEtb, bedrooms: patch.bedrooms,
        bathrooms: patch.bathrooms, furnished: patch.furnished,
        amenities: patch.amenities, available_from: patch.availableFrom,
      })
      .eq("id", id)
      .select(LISTING_SELECT)
      .single();
    if (error) throw new Error(error.message);
    return rowToListing(data);
  }
  const i = demoListings.findIndex((l) => l.id === id);
  if (i === -1) return null;
  demoListings[i] = { ...demoListings[i], ...patch, id };
  return demoListings[i];
}

export async function deleteListing(id: string): Promise<boolean> {
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }
  const i = demoListings.findIndex((l) => l.id === id);
  if (i === -1) return false;
  demoListings.splice(i, 1);
  return true;
}

export async function createViewingRequest(
  input: Omit<ViewingRequest, "id" | "status" | "createdAt">,
): Promise<ViewingRequest> {
  const supabase = getSupabase();
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from("viewing_requests")
      .insert({
        property_id: input.listingId,
        renter_id: auth.user?.id ?? null,
        name: input.name, phone: input.phone,
        preferred_date: input.preferredDate, message: input.message,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id, listingId: data.property_id, name: data.name,
      phone: data.phone, preferredDate: data.preferred_date,
      message: data.message ?? undefined, status: data.status,
      createdAt: data.created_at,
    };
  }
  const req: ViewingRequest = {
    ...input, id: `vr-${Date.now()}`, status: "pending",
    createdAt: new Date().toISOString(),
  };
  demoViewingRequests.push(req);
  return req;
}

export async function createInquiry(
  input: Omit<Inquiry, "id" | "createdAt">,
): Promise<Inquiry> {
  const supabase = getSupabase();
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from("messages")
      .insert({
        property_id: input.listingId,
        sender_id: auth.user?.id ?? null,
        name: input.name, phone: input.phone, body: input.message,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id, listingId: data.property_id, name: data.name,
      phone: data.phone, message: data.body, createdAt: data.created_at,
    };
  }
  const inquiry: Inquiry = { ...input, id: `inq-${Date.now()}`, createdAt: new Date().toISOString() };
  demoInquiries.push(inquiry);
  return inquiry;
}

export async function toggleFavorite(listingId: string): Promise<{ favorited: boolean }> {
  const supabase = getSupabase();
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) throw new Error("Sign in to save favorites.");
    const { data: existing } = await supabase
      .from("favorites")
      .select("property_id")
      .eq("user_id", auth.user.id)
      .eq("property_id", listingId)
      .maybeSingle();
    if (existing) {
      await supabase.from("favorites").delete()
        .eq("user_id", auth.user.id).eq("property_id", listingId);
      return { favorited: false };
    }
    const { error } = await supabase.from("favorites")
      .insert({ user_id: auth.user.id, property_id: listingId });
    if (error) throw new Error(error.message);
    return { favorited: true };
  }
  if (demoFavorites.has(listingId)) {
    demoFavorites.delete(listingId);
    return { favorited: false };
  }
  demoFavorites.add(listingId);
  return { favorited: true };
}

export async function getFavorites(): Promise<Listing[]> {
  const supabase = getSupabase();
  if (supabase) {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return [];
    const { data, error } = await supabase
      .from("favorites")
      .select(`properties(${LISTING_SELECT})`)
      .eq("user_id", auth.user.id);
    if (!error && data) return data.map((r: any) => rowToListing(r.properties));
    return [];
  }
  return demoListings.filter((l) => demoFavorites.has(l.id));
}
