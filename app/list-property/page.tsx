"use client";

import { useState } from "react";
import { AREAS } from "@/lib/seed";

const AMENITIES = [
  "Balcony", "Parking", "Generator", "Water tank", "Elevator",
  "Security guard", "Fitted kitchen", "Garden", "Fibre internet", "Maid's room",
];

export default function ListPropertyPage() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    title: "", area: "Bole", subcity: "", type: "apartment",
    priceEtb: "", bedrooms: "2", bathrooms: "1", sizeSqm: "",
    furnished: false, description: "", availableFrom: "",
    ownerName: "", ownerPhone: "", role: "owner",
    idDocument: false, ownershipDocument: false,
  });
  const [amenities, setAmenities] = useState<string[]>([]);

  const field =
    "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-500";
  const set = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          area: form.area,
          subcity: form.subcity,
          type: form.type,
          priceEtb: Number(form.priceEtb),
          bedrooms: Number(form.bedrooms),
          bathrooms: Number(form.bathrooms),
          sizeSqm: Number(form.sizeSqm) || 0,
          furnished: form.furnished,
          amenities,
          availableFrom: form.availableFrom || undefined,
          owner: {
            id: "pending", name: form.ownerName, role: form.role,
            verified: false, phone: form.ownerPhone,
            joinedAt: new Date().toISOString(),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not submit listing");
      setStatus(
        "Listing submitted. It will be published after Zero Broker verifies your documents.",
      );
      setStep(4);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Could not submit listing");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-black text-slate-900">List your property</h1>
      <p className="mt-2 text-slate-600">
        Free to list, no commission. Verification-first: your listing is
        published only after we check your identity and ownership documents.
      </p>

      <ol className="mt-6 flex gap-2 text-sm font-medium">
        {["Property", "Details", "Verification"].map((label, i) => (
          <li
            key={label}
            className={`rounded-full px-3 py-1.5 ${
              step === i + 1 ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div className="mt-6 space-y-4">
          <input placeholder="Listing title, e.g. Sunny 2-bedroom near Bole Medhanialem"
            value={form.title} onChange={(e) => set("title", e.target.value)} className={field} />
          <div className="grid gap-4 sm:grid-cols-2">
            <select value={form.area} onChange={(e) => set("area", e.target.value)} className={field}>
              {AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>
            <input placeholder="Subcity" value={form.subcity}
              onChange={(e) => set("subcity", e.target.value)} className={field} />
            <select value={form.type} onChange={(e) => set("type", e.target.value)} className={field}>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condominium">Condominium</option>
              <option value="studio">Studio</option>
              <option value="villa">Villa</option>
            </select>
            <input type="number" min="0" placeholder="Monthly rent (ETB)"
              value={form.priceEtb} onChange={(e) => set("priceEtb", e.target.value)} className={field} />
          </div>
          <button disabled={!form.title || !form.priceEtb} onClick={() => setStep(2)}
            className="rounded-xl bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-sm">Bedrooms
              <input type="number" min="0" value={form.bedrooms}
                onChange={(e) => set("bedrooms", e.target.value)} className={`${field} mt-1`} />
            </label>
            <label className="text-sm">Bathrooms
              <input type="number" min="1" value={form.bathrooms}
                onChange={(e) => set("bathrooms", e.target.value)} className={`${field} mt-1`} />
            </label>
            <label className="text-sm">Size (m²)
              <input type="number" min="0" value={form.sizeSqm}
                onChange={(e) => set("sizeSqm", e.target.value)} className={`${field} mt-1`} />
            </label>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={form.furnished}
              onChange={(e) => set("furnished", e.target.checked)} />
            Furnished
          </label>
          <div>
            <p className="mb-2 text-sm font-medium">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {AMENITIES.map((a) => (
                <button key={a} type="button"
                  onClick={() =>
                    setAmenities((cur) =>
                      cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a],
                    )
                  }
                  className={`rounded-full px-3 py-1.5 text-sm ${
                    amenities.includes(a) ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700"
                  }`}>
                  {a}
                </button>
              ))}
            </div>
          </div>
          <textarea rows={4} placeholder="Describe the home, the building, water/power reliability, and what is nearby…"
            value={form.description} onChange={(e) => set("description", e.target.value)} className={field} />
          <label className="block text-sm">Available from
            <input type="date" value={form.availableFrom}
              onChange={(e) => set("availableFrom", e.target.value)} className={`${field} mt-1`} />
          </label>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium">Back</button>
            <button onClick={() => setStep(3)} className="rounded-xl bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700">
              Continue to verification
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-brand-50 p-5 text-sm leading-relaxed text-slate-700">
            <p className="font-bold text-slate-900">How verification works</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Confirm your identity with a government ID (kebele ID, passport, or driving licence).</li>
              <li>Show ownership documents, or written authorisation if you represent the owner.</li>
              <li>Our team reviews and marks you as a verified owner/representative.</li>
              <li>Your listing goes live with a verified badge. Renters contact you directly.</li>
            </ol>
          </div>
          <input placeholder="Your full name" value={form.ownerName}
            onChange={(e) => set("ownerName", e.target.value)} className={field} />
          <input placeholder="Phone number" value={form.ownerPhone}
            onChange={(e) => set("ownerPhone", e.target.value)} className={field} />
          <select value={form.role} onChange={(e) => set("role", e.target.value)} className={field}>
            <option value="owner">I am the owner</option>
            <option value="authorized_representative">I am an authorised representative</option>
          </select>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={form.idDocument}
              onChange={(e) => set("idDocument", e.target.checked)} className="mt-1" />
            I will provide a government ID for verification.
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={form.ownershipDocument}
              onChange={(e) => set("ownershipDocument", e.target.checked)} className="mt-1" />
            I will provide ownership documents or written authorisation from the owner.
          </label>
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium">Back</button>
            <button
              disabled={busy || !form.ownerName || !form.ownerPhone || !form.idDocument || !form.ownershipDocument}
              onClick={submit}
              className="rounded-xl bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
              {busy ? "Submitting…" : "Submit for verification"}
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mt-8 rounded-2xl bg-brand-50 p-6 text-center">
          <p className="text-xl font-bold text-brand-900">Thank you — listing received.</p>
          <p className="mt-2 text-sm text-slate-700">
            We will review your documents and publish the listing with a
            verified badge once approved.
          </p>
        </div>
      )}
      {status && step !== 4 && <p className="mt-4 text-sm text-brand-700">{status}</p>}
    </div>
  );
}
