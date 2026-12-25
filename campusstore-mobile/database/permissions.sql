-- CampusStore Assignment 8: Secure Read-Only Data API Permissions & RLS Policies
-- Run in the Supabase SQL Editor after schema.sql and seed.sql.

-- 1. Ensure anon and authenticated can use the public schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Enforce read-only table privileges (SELECT only; no INSERT, UPDATE, DELETE)
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.category, public.products FROM anon, authenticated;
GRANT SELECT ON public.category, public.products TO anon, authenticated;

-- 3. Keep Row Level Security enabled on both tables
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Create idempotent SELECT policies for intentionally public catalogue rows
DROP POLICY IF EXISTS "Public read access for category" ON public.category;
CREATE POLICY "Public read access for category"
  ON public.category
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read access for products" ON public.products;
CREATE POLICY "Public read access for products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- ============================================================================
-- Verification Queries (inspect actual privileges and policies)
-- ============================================================================

-- Verify only SELECT is granted to anon and authenticated
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee, privilege_type;

-- Verify RLS policies exist without duplicates
SELECT schemaname, tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;
