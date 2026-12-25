import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactOwner from "@/components/ContactOwner";
import { formatEtb } from "@/components/ListingCard";
import { getListing } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/listings" className="text-sm font-medium text-brand-700 hover:underline">
        ← Back to homes
      </Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="relative h-72 sm:col-span-3 sm:h-96">
              <Image
                src={listing.images[0]}
                alt={listing.title}
                fill
                sizes="100vw"
                className="rounded-2xl object-cover"
                priority
              />
            </div>
            {listing.images.slice(1).map((src) => (
              <div key={src} className="relative h-40">
                <Image src={src} alt={listing.title} fill sizes="33vw" className="rounded-2xl object-cover" />
              </div>
            ))}
          </div>

          <h1 className="mt-6 text-3xl font-black text-slate-900">{listing.title}</h1>
          <p className="mt-2 text-slate-600">
            {listing.area} · {listing.subcity} subcity, Addis Ababa
          </p>
          <p className="mt-3 text-2xl font-bold text-brand-700">
            {formatEtb(listing.priceEtb)}
            <span className="text-base font-normal text-slate-500"> / month · no broker fee</span>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            {[
              ["Bedrooms", listing.bedrooms === 0 ? "Studio" : String(listing.bedrooms)],
              ["Bathrooms", String(listing.bathrooms)],
              ["Size", `${listing.sizeSqm} m²`],
              ["Type", listing.type],
              ["Furnished", listing.furnished ? "Yes" : "No"],
              ["Available from", listing.availableFrom],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs uppercase tracking-wide text-slate-500">{k}</p>
                <p className="mt-1 font-semibold capitalize text-slate-900">{v}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-xl font-bold text-slate-900">About this home</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{listing.description}</p>

          <h2 className="mt-8 text-xl font-bold text-slate-900">Amenities</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700 sm:grid-cols-3">
            {listing.amenities.map((a) => (
              <li key={a} className="rounded-lg bg-brand-50 px-3 py-2">✓ {a}</li>
            ))}
          </ul>
        </div>

        <ContactOwner listing={listing} />
      </div>
    </div>
  );
}
