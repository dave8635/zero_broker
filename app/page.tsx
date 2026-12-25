import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import SearchBar from "@/components/SearchBar";
import { getListings } from "@/lib/data";
import { AREAS } from "@/lib/seed";

export const dynamic = "force-dynamic";

const steps = [
  {
    title: "1. Search verified homes",
    body: "Every listing belongs to an owner or authorised representative whose identity and property documents we check before publishing.",
  },
  {
    title: "2. Talk directly",
    body: "Message or call the owner yourself. No middleman inflating the rent, no broker commission on either side.",
  },
  {
    title: "3. View and agree",
    body: "Request a viewing in the app, meet at the property, and sign your agreement directly with the owner.",
  },
];

const trust = [
  ["Document verification", "Owners submit ID and ownership or authorisation documents. Listings stay unpublished until verification passes."],
  ["No broker fees, ever", "Zero Broker charges no commission to renters or owners. The rent you see is the rent you negotiate."],
  ["Real photos, real prices", "Listings show the actual monthly rent in birr and photos of the actual home — report anything that looks wrong."],
  ["Safe communication", "Keep conversations in the app until you are ready to meet, and never pay a deposit before viewing the home."],
];

export default async function HomePage() {
  const listings = await getListings({ sort: "newest" });
  const featured = listings.filter((l) => l.featured).slice(0, 3);
  const shown = featured.length ? featured : listings.slice(0, 3);

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">
            Addis Ababa · No broker · No commission
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
            Rent your next home directly from verified owners.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-brand-50">
            Zero Broker connects renters with verified property owners and
            authorised representatives across Addis Ababa — verification-first,
            broker-free, and transparent in birr.
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="text-brand-100">Popular:</span>
            {AREAS.slice(0, 6).map((a) => (
              <Link
                key={a}
                href={`/listings?area=${encodeURIComponent(a)}`}
                className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25"
              >
                {a}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured verified listings</h2>
          <Link href="/listings" className="text-sm font-semibold text-brand-700 hover:underline">
            See all homes →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-slate-900">How Zero Broker works</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-900">Trust &amp; safety first</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {trust.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-brand-700">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-slate-900">Popular areas in Addis Ababa</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {AREAS.map((a) => (
              <Link
                key={a}
                href={`/listings?area=${encodeURIComponent(a)}`}
                className="rounded-xl bg-white px-4 py-3 font-medium text-slate-800 shadow-sm hover:text-brand-700"
              >
                {a}
              </Link>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-brand-900 px-6 py-10 text-center text-white">
            <h3 className="text-2xl font-bold">Own a home in Addis Ababa?</h3>
            <p className="mx-auto mt-2 max-w-xl text-brand-100">
              List it free, get verified once, and talk to renters directly —
              keep the commission a broker would have taken.
            </p>
            <Link
              href="/list-property"
              className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand-900 hover:bg-brand-50"
            >
              List your property
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
