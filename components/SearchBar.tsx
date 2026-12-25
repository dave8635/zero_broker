"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AREAS } from "@/lib/seed";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [type, setType] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (type) params.set("type", type);
    router.push(`/listings?${params.toString()}`);
  }

  const field =
    "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500";

  return (
    <form
      onSubmit={submit}
      className={`grid gap-3 rounded-2xl bg-white p-4 shadow-lg sm:grid-cols-2 ${
        compact ? "lg:grid-cols-5" : "lg:grid-cols-5"
      }`}
    >
      <label className="text-left">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Area</span>
        <select value={area} onChange={(e) => setArea(e.target.value)} className={field}>
          <option value="">All of Addis Ababa</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </label>
      <label className="text-left">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Max rent (ETB)</span>
        <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={field}>
          <option value="">Any price</option>
          {[15000, 25000, 40000, 60000, 100000].map((p) => (
            <option key={p} value={p}>Up to {p.toLocaleString()}</option>
          ))}
        </select>
      </label>
      <label className="text-left">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Bedrooms</span>
        <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className={field}>
          <option value="">Any</option>
          <option value="0">Studio</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>
      </label>
      <label className="text-left">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Type</span>
        <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
          <option value="">All types</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="condominium">Condominium</option>
          <option value="studio">Studio</option>
          <option value="villa">Villa</option>
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Search homes
        </button>
      </div>
    </form>
  );
}
