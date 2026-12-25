import ListingCard from "@/components/ListingCard";
import { getListings } from "@/lib/data";
import { AREAS } from "@/lib/seed";
import type { ListingFilters } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Browse homes — Zero Broker" };

type Search = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const filters: ListingFilters = {
    q: one(sp.q),
    area: one(sp.area),
    maxPrice: one(sp.maxPrice) ? Number(one(sp.maxPrice)) : undefined,
    minPrice: one(sp.minPrice) ? Number(one(sp.minPrice)) : undefined,
    bedrooms: one(sp.bedrooms) ? Number(one(sp.bedrooms)) : undefined,
    type: one(sp.type),
    furnished: one(sp.furnished) === "1",
    sort: (one(sp.sort) as ListingFilters["sort"]) ?? "newest",
  };
  const listings = await getListings(filters);

  const field =
    "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black text-slate-900">Homes for rent in Addis Ababa</h1>
      <p className="mt-2 text-slate-600">
        {listings.length} verified {listings.length === 1 ? "home" : "homes"} · direct from
        owners · no broker fee
      </p>

      <form method="get" className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl bg-slate-50 p-4">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Search</span>
          <input name="q" defaultValue={filters.q ?? ""} placeholder="Area, keyword…" className={field} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Area</span>
          <select name="area" defaultValue={filters.area ?? ""} className={field}>
            <option value="">All areas</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Max rent (ETB)</span>
          <input name="maxPrice" type="number" min="0" defaultValue={filters.maxPrice ?? ""} className={`${field} w-32`} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Bedrooms</span>
          <select name="bedrooms" defaultValue={filters.bedrooms ?? ""} className={field}>
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Type</span>
          <select name="type" defaultValue={filters.type ?? ""} className={field}>
            <option value="">All types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="condominium">Condominium</option>
            <option value="studio">Studio</option>
            <option value="villa">Villa</option>
          </select>
        </label>
        <label className="flex items-center gap-2 pb-2 text-sm font-medium text-slate-700">
          <input type="checkbox" name="furnished" value="1" defaultChecked={filters.furnished} />
          Furnished only
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Sort</span>
          <select name="sort" defaultValue={filters.sort} className={field}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="bedrooms">Most bedrooms</option>
          </select>
        </label>
        <button type="submit" className="rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          Apply
        </button>
      </form>

      {listings.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          No homes match those filters yet. Try widening your price range or area.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
