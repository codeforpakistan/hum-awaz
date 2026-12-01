# Hum Awaz Local Development Setup Guide

Run **Hum Awaz** locally with **Docker Desktop** and **Supabase CLI** (hosted Supabase is optional).

## 1. Prerequisites
- **Node.js 18+** and **pnpm** (npm install -g pnpm)
- **Docker Desktop** (Windows WSL 2, macOS, or Docker Engine on Linux)
- **Supabase CLI** (npx supabase v3.4.0+ or global supabase)

## 2. Install & Start Local Supabase
```powershell
git clone https://github.com/codeforpakistan/hum-awaz.git
cd hum-awaz
pnpm install
npx supabase start
```
Run npx supabase status anytime to view local URLs and keys.

## 3. Environment Variables (.env.local)
- **Windows PowerShell:** Copy-Item .env.example .env.local
- **macOS / Linux:** cp .env.example .env.local

Set values from npx supabase status:
```env
NEXT_PUBLIC_SUPABASE_URL="http://127.0.0.1:54321"
NEXT_PUBLIC_SUPABASE_ANON_KEY="<Publishable or anon key>"
SUPABASE_SERVICE_ROLE_KEY="<Secret or service_role key>"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Hum Awaz"
```

## 4. Migrations, Seed Data & Run App
All 10 migrations in supabase/migrations/ and supabase/seed.sql run on npx supabase start and npx supabase db reset.
```powershell
npx supabase db reset
pnpm dev
```
Open http://localhost:3000.

## 5. Local Auth & Admin Role SQL
Local email confirmation is disabled in supabase/config.jsonc (enable_confirmations: false), so users registered at /register sign in immediately. Production email confirmation remains unchanged.

To assign government_admin locally, run in Supabase Studio (http://127.0.0.1:54323 -> SQL Editor):
```sql
INSERT INTO public.user_roles (user_id, role, scope, is_active)
SELECT id, 'government_admin', 'platform', true
FROM auth.users
WHERE email = 'your-registered-email@example.com'
ON CONFLICT DO NOTHING;
```

## 6. Test Admin API & Stop Services
- Admin API: GET http://localhost:3000/api/admin/users with header Authorization: Bearer <ACCESS_TOKEN>
- Stop local Supabase: npx supabase stop
- Hosted Supabase (optional): put your cloud URL, anon key, and service-role key in .env.local and run the 10 migrations in supabase/migrations/.
