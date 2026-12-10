# Project notes

## Current implementation boundaries
- Public project, skills and experience examples are currently rendered from `data/portfolio.ts` so the site has a usable demo immediately.
- The admin overview and content list pages read from Supabase after authentication.
- Admin CRUD forms are not implemented in this starter ZIP; use Supabase Table Editor for content updates until a dedicated form workflow is built.
- Contact page currently provides direct email and LinkedIn links; no message persistence/email send action is wired.
- Visitor analytics is not enabled. Add a privacy-aware analytics provider if required.

## Suggested next development phase
1. Switch public pages to server-side Supabase queries.
2. Implement admin CRUD forms with validation and image uploads to Supabase Storage.
3. Add admin role allowlist and RLS policies.
4. Add contact submission API, anti-spam controls and email delivery.
5. Add blog editor, SEO settings and privacy-aware analytics.
