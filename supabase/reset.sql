-- ============================================================
-- GeoFinance Pulse — Full Supabase Reset
-- Run this FIRST, then run schema.sql
-- ============================================================

-- Drop triggers
DROP TRIGGER IF EXISTS blog_posts_updated_at ON public.blog_posts;

-- Drop functions
DROP FUNCTION IF EXISTS update_updated_at();

-- Drop policies (blog_posts)
DROP POLICY IF EXISTS "Public read published" ON public.blog_posts;
DROP POLICY IF EXISTS "Auth full access" ON public.blog_posts;

-- Drop policies (site_settings)
DROP POLICY IF EXISTS "Public read settings" ON public.site_settings;
DROP POLICY IF EXISTS "Auth modify settings" ON public.site_settings;

-- Drop policies (media_files)
DROP POLICY IF EXISTS "Public read media" ON public.media_files;
DROP POLICY IF EXISTS "Auth manage media" ON public.media_files;

-- Drop tables
DROP TABLE IF EXISTS public.blog_posts CASCADE;
DROP TABLE IF EXISTS public.site_settings CASCADE;
DROP TABLE IF EXISTS public.media_files CASCADE;

-- Clear storage bucket contents (keeps the bucket itself)
-- Run this only if you already have a "media" bucket
DELETE FROM storage.objects WHERE bucket_id = 'media';

-- Done — safe to run schema.sql now
