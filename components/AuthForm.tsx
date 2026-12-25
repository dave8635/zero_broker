"use client";

import Link from "next/link";
import { useState } from "react";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const field =
    "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-500";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const name = String(form.get("name") ?? "");
    const supabase = getSupabase();
    if (!supabase) {
      setStatus(
        "Demo mode: Supabase is not configured yet, so accounts are disabled. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable sign-in.",
      );
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        });
        if (error) throw error;
        setStatus("Account created. Check your email to confirm, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setStatus("Signed in. Welcome back to Zero Broker.");
        window.location.href = "/listings";
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-3xl font-black text-slate-900">
        {mode === "login" ? "Sign in" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {mode === "login"
          ? "Manage your listings, favorites, and viewing requests."
          : "Renters and owners use the same account. Owners complete verification before publishing."}
      </p>
      {!isSupabaseConfigured && (
        <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mode — connect Supabase (see README) to enable real accounts.
        </p>
      )}
      <form onSubmit={submit} className="mt-6 space-y-3">
        {mode === "signup" && (
          <input name="name" required placeholder="Full name" className={field} />
        )}
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="password" required minLength={6} placeholder="Password" className={field} />
        <button
          disabled={busy}
          className="w-full rounded-xl bg-brand-600 px-4 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
        </button>
        {status && <p className="text-sm text-brand-700">{status}</p>}
      </form>
      <p className="mt-6 text-sm text-slate-600">
        {mode === "login" ? (
          <>New to Zero Broker? <Link href="/signup" className="font-semibold text-brand-700">Create an account</Link></>
        ) : (
          <>Already have an account? <Link href="/login" className="font-semibold text-brand-700">Sign in</Link></>
        )}
      </p>
    </div>
  );
}
