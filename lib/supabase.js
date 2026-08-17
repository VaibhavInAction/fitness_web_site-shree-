import { createClient } from "@supabase/supabase-js";

// Server-only. Uses the service role key, so never import this into a client component.
export function supabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}
