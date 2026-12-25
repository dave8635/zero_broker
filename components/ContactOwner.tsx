"use client";

import { useState } from "react";
import type { Listing } from "@/lib/types";

export default function ContactOwner({ listing }: { listing: Listing }) {
  const [tab, setTab] = useState<"viewing" | "message">("viewing");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const field =
    "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-500";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    const form = new FormData(e.currentTarget);
    const endpoint = tab === "viewing" ? "/api/viewing-requests" : "/api/inquiries";
    const body =
      tab === "viewing"
        ? {
            listingId: listing.id,
            name: form.get("name"),
            phone: form.get("phone"),
            preferredDate: form.get("preferredDate"),
            message: form.get("message"),
          }
        : {
            listingId: listing.id,
            name: form.get("name"),
            phone: form.get("phone"),
            message: form.get("message"),
          };
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setStatus(
        tab === "viewing"
          ? "Viewing requested. The owner will contact you to confirm."
          : "Message sent directly to the owner.",
      );
      e.currentTarget.reset();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function toggleFavorite() {
    const res = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ listingId: listing.id }),
    });
    if (res.ok) {
      const data = await res.json();
      setFavorited(Boolean(data.favorited));
    }
  }

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
          {listing.owner.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{listing.owner.name}</p>
          <p className="text-sm text-slate-500">
            {listing.owner.verified ? "✓ Verified " : ""}
            {listing.owner.role === "owner" ? "owner" : "authorised representative"}
          </p>
        </div>
      </div>
      {listing.owner.phone && (
        <a
          href={`tel:${listing.owner.phone.replace(/\s/g, "")}`}
          className="mt-4 block rounded-xl border border-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          Call {listing.owner.phone}
        </a>
      )}
      <button
        onClick={toggleFavorite}
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        {favorited ? "♥ Saved to favorites" : "♡ Save to favorites"}
      </button>

      <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-medium">
        <button
          onClick={() => setTab("viewing")}
          className={`rounded-lg py-2 ${tab === "viewing" ? "bg-white shadow-sm" : "text-slate-600"}`}
        >
          Request viewing
        </button>
        <button
          onClick={() => setTab("message")}
          className={`rounded-lg py-2 ${tab === "message" ? "bg-white shadow-sm" : "text-slate-600"}`}
        >
          Message owner
        </button>
      </div>

      <form onSubmit={submit} className="mt-4 space-y-3">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="phone" required placeholder="Phone (e.g. 0911 234 567)" className={field} />
        {tab === "viewing" && (
          <label className="block text-sm text-slate-600">
            Preferred date
            <input name="preferredDate" type="date" required className={`${field} mt-1`} />
          </label>
        )}
        <textarea
          name="message"
          rows={3}
          required={tab === "message"}
          placeholder={tab === "viewing" ? "Anything the owner should know? (optional)" : "Write your message…"}
          className={field}
        />
        <button
          disabled={busy}
          className="w-full rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {busy ? "Sending…" : tab === "viewing" ? "Request viewing" : "Send message"}
        </button>
        {status && <p className="text-sm text-brand-700">{status}</p>}
        <p className="text-xs leading-relaxed text-slate-500">
          No broker fee. Never pay a deposit before viewing the home and
          confirming the owner&apos;s documents.
        </p>
      </form>
    </aside>
  );
}
