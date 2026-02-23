# Spirit Covenant site (Cloudflare Pages)

## Deploy (recommended)
1) Push this folder to GitHub.
2) Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → connect the repo.
3) Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
4) Environment variables (Cloudflare Pages → Settings → Variables and Secrets):
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase Publishable/Anon key

## Admin access
- Open: `/admin`
- Login is **email magic link** only.
- Only emails that pass `public.is_admin()` in Supabase will be able to do admin actions.

## SPA routing (fixes 404 on refresh)
This project includes `/public/_redirects` with:

`/* /index.html 200`

Cloudflare Pages will route `/admin`, `/events`, etc. correctly.
