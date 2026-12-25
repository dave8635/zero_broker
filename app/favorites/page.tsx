import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { getFavorites } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Favorites — Zero Broker" };

export default async function FavoritesPage() {
  const favorites = await getFavorites();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black text-slate-900">Saved favorites</h1>
      {favorites.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          No favorites yet.{" "}
          <Link href="/listings" className="font-semibold text-brand-700">Browse homes</Link>{" "}
          and tap “Save to favorites” on any listing.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
