-- ============================================================
-- GeoFinance Pulse — Full Supabase Reset
-- Run this FIRST, then run schema.sql
-- Safe to run even on a brand new / empty project
-- ============================================================

-- Drop tables (CASCADE removes triggers, policies, and indexes automatically)
DROP TABLE IF EXISTS public.blog_posts CASCADE;
DROP TABLE IF EXISTS public.site_settings CASCADE;
DROP TABLE IF EXISTS public.media_files CASCADE;

-- Drop function
DROP FUNCTION IF EXISTS update_updated_at() CASCADE;

-- Drop storage object policies
DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth upload to media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete from media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth update media bucket" ON storage.objects;

-- NOTE: To clear the media storage bucket go to:
-- Supabase Dashboard → Storage → media → select all → delete
-- Then delete the bucket itself before re-running schema.sql
-- (Supabase blocks direct SQL deletes on storage tables)

-- Done — safe to run schema.sql now
