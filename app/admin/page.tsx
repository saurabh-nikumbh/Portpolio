import Link from "next/link";
import { requireAdminUser } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export default async function Admin() {
  const user = await requireAdminUser();
  const supabase = await createClient();
  const results = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("experiences").select("*", { count: "exact", head: true }),
    supabase.from("certifications").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("*", { count: "exact", head: true })
  ]);
  const queryError = results.find((result) => result.error)?.error;
  if (queryError) throw new Error(`Unable to load admin dashboard: ${queryError.message}`);

  const [projects, experience, certs, posts] = results.map((result) => result.count ?? 0);
  const cards = [["Projects", projects], ["Experience", experience], ["Certifications", certs], ["Blog posts", posts]] as const;

  return (
    <main className="container page">
      <div className="eyebrow">CONTENT MANAGEMENT</div>
      <h1 className="page-title">Admin dashboard</h1>
      <p className="muted">Signed in as {user.email}. Manage your portfolio content in Supabase for this starter version.</p>
      <div className="admin-shell" style={{ marginTop: 28 }}>
        <aside className="admin-side">
          <strong>SKN. ADMIN</strong>
          <Link href="/admin">Overview</Link>
          <Link href="/admin/projects">Projects</Link>
          <Link href="/admin/experiences">Experience</Link>
          <Link href="/admin/certifications">Certifications</Link>
          <Link href="/admin/blog">Blog posts</Link>
        </aside>
        <section className="admin-main">
          <div className="admin-cards">
            {cards.map(([name, count]) => (
              <div className="admin-card" key={name}>
                <strong>{count}</strong>
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className="notice">
            Your private admin route is protected by Supabase authentication. Configure the database schema and RLS policies in supabase/migrations before using content management features.
          </div>
          <div className="panel" style={{ padding: 22 }}>
            <h2>Next setup steps</h2>
            <ol className="muted">
              <li>Configure Supabase credentials in .env.local.</li>
              <li>Run the SQL migration in the Supabase SQL Editor.</li>
              <li>Create your admin user in Supabase Authentication.</li>
              <li>Use the database tables to add and update portfolio content.</li>
            </ol>
          </div>
        </section>
      </div>
    </main>
  );
}
