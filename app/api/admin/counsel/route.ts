import { NextResponse } from "next/server";
import { z } from "zod";
import { counselFields, getCounselAdminClient, portraitBucket } from "@/lib/counsel-members";

const fields = z.object({
  name: z.string().trim().min(1).max(120),
  designation: z.string().trim().min(1).max(120),
  practice_area: z.string().trim().min(1).max(120),
  qualifications: z.string().trim().max(2000).optional(),
  sort_order: z.coerce.number().int().min(0).max(9999)
});
const identifier = z.string().regex(/^[a-z0-9-]{1,80}$/);
const photoExtensions: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function GET() {
  const db = await getCounselAdminClient();
  if (!db) return errorResponse("Administrator access required.", 403);
  const { data, error } = await db.from("counsel_members").select(counselFields).order("sort_order").order("id");
  return error ? errorResponse("Could not load counsel profiles.", 500) : NextResponse.json(data);
}

export async function POST(request: Request) {
  const db = await getCounselAdminClient();
  if (!db) return errorResponse("Administrator access required.", 403);
  if (Number(request.headers.get("content-length")) > 4_300_000) return errorResponse("Photo must be 4 MB or smaller.", 413);
  const form = await request.formData().catch(() => null);
  if (!form) return errorResponse("Invalid profile data.", 400);
  if (form.get("intent") === "delete") {
    const id = identifier.safeParse(form.get("id"));
    if (!id.success) return errorResponse("Invalid profile.", 400);
    const { data, error } = await db.from("counsel_members").delete().eq("id", id.data).select("id").maybeSingle();
    if (error || !data) return errorResponse("Could not delete the profile.", 400);
    return NextResponse.redirect(new URL("/admin/dashboard/counsel?status=deleted", request.url), 303);
  }
  const details = fields.safeParse(Object.fromEntries(form));
  const id = form.get("id");
  if (!details.success || (id && !identifier.safeParse(id).success)) return errorResponse("Enter a name, title, practice area and valid display order.", 400);
  const photo = form.get("photo");
  let portrait: string | null | undefined = form.get("remove_photo") === "true" ? null : undefined;
  if (photo instanceof File && photo.size) {
    const extension = photoExtensions[photo.type];
    if (!extension || photo.size > 4 * 1024 * 1024) return errorResponse("Choose a JPG, PNG or WebP up to 4 MB.", 400);
    portrait = `counsel/${crypto.randomUUID()}.${extension}`;
    const { error } = await db.storage.from(portraitBucket).upload(portrait, photo, { contentType: photo.type });
    if (error) return errorResponse("Could not upload the portrait.", 500);
  }
  const values = portrait === undefined ? details.data : { ...details.data, portrait_path: portrait };
  const query = id ? db.from("counsel_members").update(values).eq("id", id) : db.from("counsel_members").insert(values);
  const { data, error } = await query.select(counselFields).single();
  if (error) {
    if (portrait) await db.storage.from(portraitBucket).remove([portrait]);
    return errorResponse("Could not save the profile.", 500);
  }
  return form.get("intent") === "save"
    ? NextResponse.redirect(new URL("/admin/dashboard/counsel?status=saved", request.url), 303)
    : NextResponse.json(data);
}

export async function DELETE(request: Request) {
  const db = await getCounselAdminClient();
  if (!db) return errorResponse("Administrator access required.", 403);
  const id = identifier.safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return errorResponse("Invalid profile.", 400);
  const { data, error } = await db.from("counsel_members").delete().eq("id", id.data).select("id").maybeSingle();
  if (error) return errorResponse("Could not delete the profile.", 500);
  return data ? NextResponse.json({ deleted: true }) : errorResponse("Profile not found.", 404);
}
