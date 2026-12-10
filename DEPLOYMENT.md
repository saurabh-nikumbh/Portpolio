# Deployment & production checklist

## Before launch
- [ ] Replace sample copy with verified professional information.
- [ ] Add a professional headshot and sanitized project images.
- [ ] Add your actual resume PDF to `public/resume/`.
- [ ] Replace sample project concepts with real work; remove confidential client information.
- [ ] Add credential verification URL and date.
- [ ] Set Supabase auth redirect URLs for local and production domains.
- [ ] Disable public user registration.
- [ ] Replace broad authenticated-write RLS policies with an admin-only policy.
- [ ] Add contact form server action/API route with CAPTCHA/rate limiting and email delivery.
- [ ] Add privacy notice and analytics consent if analytics is enabled.
- [ ] Configure custom domain, metadata, sitemap and social preview image.

## Vercel
Set the following environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Deploy the Next.js app. Keep private keys out of client environment variables.
