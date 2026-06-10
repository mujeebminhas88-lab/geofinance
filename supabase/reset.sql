-- ============================================================
-- GeoFinance Pulse — Full Supabase Reset
-- Run this FIRST, then run schema.sql
-- Safe to run even on a brand new / empty project
-- ============================================================

-- Drop tables (CASCADE removes triggers, policies, and indexes automatically)
DROP TABLE IF EXISTS public.blog_posts CASCADE;
DROP TABLE IF EXISTS public.site_settings CASCADE;
DROP TABLE IF EXISTS public.media_files CASCADE;

-- Drop function (CASCADE removes any triggers that depend on it)
DROP FUNCTION IF EXISTS update_updated_at() CASCADE;

-- Drop storage policies
DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth upload to media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete from media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth update media bucket" ON storage.objects;

-- Clear all files from the media bucket and remove the bucket
DELETE FROM storage.objects WHERE bucket_id = 'media';
DELETE FROM storage.buckets WHERE id = 'media';

-- Done — safe to run schema.sql now
