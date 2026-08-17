import { alertOwner } from "@/lib/notify";
import { supabase } from "@/lib/supabase";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  const lead = {
    name: String(body.name || "").trim(),
    phone: String(body.phone || "").trim(),
    goal: String(body.goal || "").trim(),
    preferred_time: String(body.preferred_time || "").trim(),
    source: String(body.source || "website").trim(),
  };

  if (!lead.name || !lead.phone || !lead.goal || !lead.preferred_time) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  const db = supabase();
  if (!db) {
    console.error("SUPABASE_URL / SUPABASE_SERVICE_KEY are not set — lead not saved:", lead);
    return Response.json({ error: "Not configured" }, { status: 500 });
  }

  const { error } = await db.from("leads").insert(lead);
  if (error) {
    console.error("lead insert failed", error, lead);
    return Response.json({ error: "Could not save" }, { status: 500 });
  }

  await alertOwner(lead);
  return Response.json({ ok: true });
}
