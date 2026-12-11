import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AdminRecord = {
  id: string;
  title?: string | null;
  role?: string | null;
  name?: string | null;
  company?: string | null;
  category?: string | null;
  period?: string | null;
  issuer?: string | null;
  slug?: string | null;
  published?: boolean | null;
};

export async function requireAdminUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(`Unable to verify admin session: ${error.message}`);
  }

  if (user?.app_metadata.role !== "admin") {
    redirect("/admin/login");
  }

  return user;
}
