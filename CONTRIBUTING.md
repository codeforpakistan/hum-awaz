# Contributing to Hum Awaz

Thank you for contributing to Hum Awaz! Please follow these guidelines when opening a pull request.

## Getting Started

1. Always branch from the latest `main` branch:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-branch-name
   ```
2. **Do not start from [pull request #10](https://github.com/codeforpakistan/hum-awaz/pull/10).** That branch replaces Supabase with Prisma and NextAuth and conflicts with `main`.
3. Use `pnpm` as the package manager:
   ```bash
   pnpm install
   pnpm dev
   ```

## Database Setup

For local development with Supabase Docker, see `SETUP.md`.

If you are setting up a fresh Supabase project manually, run the SQL migrations in this exact order:

1. `migrations/schema/001_base_tables.sql`
2. `migrations/schema/002_budget_system.sql`
3. `migrations/schema/003_enhanced_features.sql`
4. `migrations/schema/004_rls_policies.sql`
5. `migrations/schema/005_functions_triggers.sql`
6. `migrations/admin-dashboard/001_admin_user_roles.sql` through `005_complete_admin_policies.sql`

## Before Opening a Pull Request

- Keep changes focused on a single issue.
- Do not commit `.env.local` or any secrets.
- Verify the app builds cleanly with `pnpm build`.
