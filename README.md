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
- Node.js 20+
- npm
- Supabase project

## Run locally
1. Extract the ZIP.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase Project URL and anon/publishable key.
6. Run the SQL in `supabase/migrations/001_initial_schema.sql` in Supabase SQL Editor.
7. Optionally run `supabase/seed.sql`.
8. Create your administrator user in Supabase Dashboard → Authentication → Users. Disable public sign-ups.
9. Run `npm run dev`.
10. Visit `http://localhost:3000`; admin login is at `http://localhost:3000/admin/login`.

## Supabase setup
1. Create a project at https://supabase.com.
2. Open Project Settings → API and copy the Project URL and anon/publishable key.
3. Paste them into `.env.local`.
4. Run migration SQL and seed SQL in the SQL Editor.
5. In Authentication settings, turn off public sign-ups. Create your own user through the dashboard/invite flow.
6. Important: the included authenticated-write RLS policy is a starter policy. It permits any authenticated user to manage CMS tables. Before production, replace it with an admin-only allowlist/role policy and do not invite untrusted users.

## Content editing
- Current starter content is in `data/portfolio.ts` for the public demo.
- Database seed examples are in `supabase/seed.sql`.
- Admin list screens use Supabase database tables.
- Add a PDF at `public/resume/Saurabh_Nikumbh_Resume.pdf` for the Download CV link.
- Replace sample project ideas with actual projects and only publish claims you can substantiate.

## Build
`npm run build`

## Deploy to Vercel
1. Push this folder to a private/public Git repository.
2. Import the repository into https://vercel.com.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as project environment variables.
4. Deploy.
5. Add your custom domain in Vercel and configure DNS as instructed.

## Security notes
- Never expose Supabase service-role keys in browser code or `NEXT_PUBLIC_` variables.
- Do not rely on hidden UI for authorization; enforce access with Supabase Auth and RLS.
- The starter middleware refreshes auth sessions. The admin route checks the authenticated user server-side.
- Contact messages can be inserted under a constrained RLS policy, but the UI does not submit them yet.
- Add a dedicated admin allowlist/role and rate limiting before public launch.
