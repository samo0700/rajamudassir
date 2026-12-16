import { redirect } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { counselFields, getCounselAdminClient, type CounselMember } from "@/lib/counsel-members";

const endpoint = "/api/admin/counsel";

function ProfileForm({ member }: { member?: CounselMember }) {
  return <form action={endpoint} method="post" encType="multipart/form-data" className="form-card form-grid">
    <input name="intent" type="hidden" value="save" />
    {member && <input name="id" type="hidden" value={member.id} />}
    <label>Name<input name="name" required maxLength={120} defaultValue={member?.name} /></label>
    <label>Title<input name="designation" required maxLength={120} defaultValue={member?.designation ?? "Counsel"} /></label>
    <label>Expertise<input name="practice_area" required maxLength={120} defaultValue={member?.practice_area} /></label>
    <label className="field-full">Qualifications<textarea name="qualifications" rows={4} maxLength={2000} defaultValue={member?.qualifications} /></label>
    <label>Display order<input name="sort_order" type="number" min={0} max={9999} required defaultValue={member?.sort_order ?? 100} /></label>
    <label>Portrait (JPG, PNG or WebP, up to 4 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
    {member?.portrait_path && <label className="whatsapp-consent"><input name="remove_photo" type="checkbox" value="true" /> Remove current portrait</label>}
    <button className="button button-dark">Save profile</button>
  </form>;
}

export default async function CounselAdminPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const db = await getCounselAdminClient();
  if (!db) redirect("/admin/login");
  const { data, error } = await db.from("counsel_members").select(counselFields).order("sort_order").order("id");
  if (error) return <section className="wrap section"><h1>Manage counsel</h1><p>Could not load counsel profiles.</p></section>;
  const { status } = await searchParams;
  return <section className="counsel-admin"><div className="wrap">
    <h1 className="counsel-admin-heading">Manage counsel</h1>
    {status === "saved" && <p role="status">Profile saved.</p>}
    {status === "deleted" && <p role="status">Profile deleted.</p>}
    <details className="counsel-admin-add"><summary className="button button-primary"><Plus size={17} aria-hidden="true" /> Add counsel</summary><ProfileForm /></details>
    <div className="counsel-grid counsel-admin-list">{data.map((member) => <article className="counsel-card" key={member.id}>
      <span className="counsel-role">{member.designation}</span>
      <h3>{member.name}</h3>
      <p>{member.practice_area} · {member.portrait_path ? "Portrait uploaded" : "No portrait"}</p>
      <div className="counsel-admin-actions">
      <details><summary className="button button-dark"><Pencil size={15} aria-hidden="true" /> Edit profile</summary><ProfileForm member={member} /></details>
      <details><summary className="button counsel-delete"><Trash2 size={15} aria-hidden="true" /> Delete profile</summary>
        <form action={endpoint} method="post">
          <input name="intent" type="hidden" value="delete" />
          <input name="id" type="hidden" value={member.id} />
          <p>Remove {member.name} from the public counsel list?</p>
          <button className="button counsel-delete">Confirm delete</button>
        </form>
      </details>
      </div>
    </article>)}</div>
  </div></section>;
}
