import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const destination = new URL("/admin/login", request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== destination.origin) return new Response("Invalid request origin.", { status: 403 });
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error && error.name !== "AuthSessionMissingError") {
    return new Response("Sign out failed. Return to the dashboard and try again.", { status: 503 });
  }
  return NextResponse.redirect(destination, 303);
}
