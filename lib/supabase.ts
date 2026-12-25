import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase is optional at runtime: when the env vars are missing the app
 * runs in demo mode on seed data (see lib/data.ts). Set
 * NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
 * after creating a Supabase project and applying supabase/schema.sql.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) client = createClient(supabaseUrl!, supabaseAnonKey!);
  return client;
}
