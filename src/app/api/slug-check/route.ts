import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getPublicSupabaseEnv } from "@/modules/core/env";
import { isReservedSlug } from "@/modules/links/validation/reserved-slugs";
import { slugSchema } from "@/modules/links/validation/slug";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const rawSlug = new URL(request.url).searchParams.get("slug") ?? "";
  const parsed = slugSchema.safeParse(rawSlug);

  if (!parsed.success) {
    return NextResponse.json({ available: false, reason: "invalid" }, { status: 400 });
  }

  const slug = parsed.data;
  if (isReservedSlug(slug)) {
    return NextResponse.json({ available: false, reason: "reserved" });
  }

  const env = getPublicSupabaseEnv();
  if (!env) {
    return NextResponse.json({ available: false, reason: "service_unavailable" }, { status: 503 });
  }

  const supabase = createClient(env.url, env.anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await supabase.rpc("get_public_profile", { p_slug: slug });

  if (error) {
    return NextResponse.json({ available: false, reason: "service_unavailable" }, { status: 503 });
  }

  return NextResponse.json({ available: !data, reason: data ? "taken" : undefined });
}
