# Saurabh K. Nikumbh — Data Analytics Portfolio

A responsive Next.js portfolio starter with a Supabase-backed private admin area.

## What's included
- Public pages: Home, About, Projects, Project details, Experience, Certifications, Contact.
- Private `/admin` dashboard protected by Supabase authentication.
- Admin list pages read project, experience, certification and blog records from Supabase.
- PostgreSQL schema, RLS policies and seed data.
- Responsive dark portfolio UI.
- TypeScript and Tailwind setup.

> This is a working starter project, not a fully finished visual CMS. The admin dashboard currently provides secure login, overview and database-backed record listings. Create/edit/delete forms and email delivery need to be added/configured before production use. You can manage content through the Supabase Table Editor in the meantime.

## Requirements
- Node.js 20 or later
- npm
- Supabase project (required for the admin area)

## Run locally
1. Run `npm ci`.
2. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon/publishable key.
3. Run the SQL migrations in `supabase/migrations/` in filename order in Supabase SQL Editor.
4. Create an administrator user and set its trusted **app metadata** to `{"role":"admin"}`. Disable public sign-ups.
5. Optionally run `supabase/seed.sql`. Its project descriptions are illustrative; replace them with verified portfolio content before publishing.
6. Run `npm run dev`.
7. Visit `http://localhost:3000`; admin login is at `http://localhost:3000/admin/login`.

## Supabase setup
1. Create a project at https://supabase.com.
2. Open Project Settings → API and copy the Project URL and anon/publishable key.
3. Paste them into `.env.local`.
4. Run all SQL migrations in `supabase/migrations/` in filename order. Migration `002_lock_cms_to_admin_role.sql` restricts CMS writes and private message reads to users with `app_metadata.role` set to `admin`.
5. In Authentication settings, turn off public sign-ups. Create your administrator through the dashboard/invite flow and set its **app metadata** to `{"role":"admin"}`. Do not use user-editable `user_metadata` for authorization.

## Content editing
- Current starter content is in `data/portfolio.ts` for the public demo.
- Database seed examples are in `supabase/seed.sql`.
- Admin list screens use Supabase database tables.
- Add a PDF at `public/resume/Saurabh_Nikumbh_Resume.pdf` for the Download CV link.
- Replace sample project ideas with actual projects and only publish claims you can substantiate.

## Validate
```powershell
npm ci
npm run lint
npm run build
```

## Deploy to Vercel
1. Push this folder to a private/public Git repository.
2. Import the repository into https://vercel.com.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for the Vercel environments you use (Production and Preview as appropriate).
4. Deploy and verify the public pages and `/admin/login`.
5. Set the Supabase Auth Site URL and allowed redirect URLs for your production domain and any Vercel preview URLs.
6. Add your custom domain in Vercel and configure DNS as instructed.

## Security notes
- Never expose Supabase service-role keys in browser code or `NEXT_PUBLIC_` variables.
- Do not rely on hidden UI for authorization; enforce access with Supabase Auth and RLS.
- The middleware refreshes auth sessions. Admin pages verify the authenticated user's trusted `app_metadata.role` server-side, and database RLS enforces the same role.
- Contact messages can be inserted under a constrained RLS policy, but the UI does not submit them yet.
- The admin area is a read-only CMS starter; content editing is done through Supabase Table Editor.
