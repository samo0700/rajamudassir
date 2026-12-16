import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { requireAdminApi } from "@/lib/admin-auth";
import { defaultProfile, defaultSettings } from "@/lib/defaults";

export const metadata: Metadata = { title: "Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage({ searchParams }: { searchParams: Promise<{ section?: string }> }) {
  const auth = await requireAdminApi();
  if ("response" in auth) redirect("/admin/login");
  const db = auth.supabase;
  const [profile, settings, services, consultations, messages] = await Promise.all([
    db.from("profiles").select("*").eq("id", "main").maybeSingle(),
    db.from("site_settings").select("*").eq("id", "main").maybeSingle(),
    db.from("services").select("*").order("display_order"),
    db.from("consultations").select("*, consultation_documents(id,file_name,file_size,file_type)").order("created_at", { ascending: false }),
    db.from("contact_messages").select("*").order("created_at", { ascending: false })
  ]);
  const failed = [
    profile.error && "counsel profile",
    settings.error && "office settings",
    services.error && "services",
    consultations.error && "consultations",
    messages.error && "messages"
  ].filter(Boolean);
  const { section } = await searchParams;
  return <div className="admin-mode"><AdminDashboard key={section} initialSection={section} initialData={{
    profile: profile.data ?? defaultProfile,
    settings: settings.data ?? defaultSettings,
    services: services.data ?? [],
    consultations: consultations.data ?? [],
    messages: messages.data ?? []
  }} initialError={failed.length ? `Could not load ${failed.join(", ")}. Use Refresh to retry.` : ""} /></div>;
}
