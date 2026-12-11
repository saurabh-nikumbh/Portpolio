# Vercel deployment checklist

## 1. Verify the content

- Replace illustrative project descriptions with work you can verify and are permitted to share. Remove confidential client details.
- Check profile details, dates, links, certification claims, and the headshot.
- Add the resume at `public/resume/Saurabh_Nikumbh_Resume.pdf` if you want the download link to work.
- Add a privacy notice and configure analytics consent if analytics is introduced.

## 2. Configure Supabase

- Run every SQL migration in `supabase/migrations/` in filename order. Migration `002_lock_cms_to_admin_role.sql` limits CMS writes and private message reads to admins.
- Disable public sign-ups and create the administrator account using the Supabase dashboard or an invite.
- Set that user's trusted **app metadata** to `{"role":"admin"}`. Do not use user-editable `user_metadata` for authorization.
- Set the Supabase Auth Site URL to the production domain and add production and required Vercel preview URLs to its redirect allow list.
- `supabase/seed.sql` contains illustrative portfolio projects; review and replace these before using the seed in production.

## 3. Deploy to Vercel

- Import the repository into Vercel as a Next.js project. The default Next.js build and output settings are appropriate.
- Use Node.js 20 or later.
- Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel for Production and any Preview environments that need Supabase-backed admin access.
- Optionally set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (for example, `https://your-domain.example`) to generate canonical sitemap and Open Graph URLs. Vercel's production project URL is used when this is not set.
- Never add a Supabase service-role key to a `NEXT_PUBLIC_*` variable or the browser bundle.
- Deploy, then verify the homepage, project pages, theme toggle, and `/admin/login`. Verify admin access only with the configured admin account.
- Add a custom domain in Vercel and configure DNS as instructed. Update Supabase Auth URLs after the domain is active.

## 4. Local pre-deploy checks

```powershell
npm ci
npm run lint
npm run build
```

The contact page intentionally offers email and LinkedIn links rather than collecting messages; no email provider or contact form endpoint is configured.
