import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { counselTeam } from "@/lib/firm";

export type CounselMember = {
  id: string;
  name: string;
  designation: string;
  practice_area: string;
  qualifications?: string;
  portrait_path: string | null;
  sort_order: number;
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const counselFields = "id,name,designation,practice_area,portrait_path,sort_order,qualifications";
export const portraitBucket = "public-assets";

export function counselPortraitUrl(path: string) {
  if (path.startsWith("local/")) return `/${path.slice("local/".length)}`;
  return `${url}/storage/v1/object/public/${portraitBucket}/${path}`;
}

const featuredCounsel = ["raja-mahmood-subhani", "noman-attique-gujjar"];

function counselPriority(id: string) {
  const position = featuredCounsel.indexOf(id);
  return position === -1 ? featuredCounsel.length : position;
}

export async function getCounselMembers(): Promise<CounselMember[]> {
  if (url && key) {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await db.from("counsel_members").select(counselFields).order("sort_order").order("id");
    if (!error) return data.sort((left, right) => counselPriority(left.id) - counselPriority(right.id));
  }
  const order = [...featuredCounsel, "athar-touqeer", "raja-mudassir", "usman-touqeer"];
  return order.flatMap((id, index) => {
    const member = counselTeam.find((item) => item.id === id);
    if (!member) return [];
    return [{
      id,
      name: id === "raja-mudassir" ? "Raja Mudassir Subhani" : member.name,
      designation: member.designation,
      practice_area: member.practiceArea,
      portrait_path: null,
      sort_order: (index + 1) * 10
    }];
  });
}

export async function getCounselAdminClient() {
  if (!url || !key) return null;
  const cookieStore = await cookies();
  const db = createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (items: { name: string; value: string; options: CookieOptions }[]) => {
        try {
          for (const { name, value, options } of items) cookieStore.set(name, value, options);
        } catch {
          // The auth proxy refreshes sessions for Server Components.
        }
      }
    }
  });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data: permitted } = await db.rpc("is_admin");
  return permitted === true ? db : null;
}
