import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/types";

export const formatEtb = (n: number) => `${n.toLocaleString("en-US")} ETB`;

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="relative h-48 w-full">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover transition group-hover:scale-105"
        />
        {listing.owner.verified && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
            ✓ Verified {listing.owner.role === "owner" ? "owner" : "representative"}
          </span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white">
          No broker fee
        </span>
      </div>
      <div className="p-4">
        <p className="text-lg font-bold text-slate-900">
          {formatEtb(listing.priceEtb)}
          <span className="text-sm font-normal text-slate-500"> / month</span>
        </p>
        <h3 className="mt-1 line-clamp-2 font-medium text-slate-800">{listing.title}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {listing.area} · {listing.subcity}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {listing.bedrooms === 0 ? "Studio" : `${listing.bedrooms} bed`} ·{" "}
          {listing.bathrooms} bath · {listing.sizeSqm} m²
          {listing.furnished ? " · Furnished" : ""}
        </p>
      </div>
    </Link>
  );
}
