-- ============================================================
-- GeoFinance Pulse — Supabase Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Blog posts
CREATE TABLE public.blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  slug TEXT UNIQUE NOT NULL DEFAULT '',
  excerpt TEXT DEFAULT '',
  content TEXT DEFAULT '',
  featured_image TEXT DEFAULT '',
  category TEXT DEFAULT 'general',
  tags TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  read_time INTEGER DEFAULT 5,
  author TEXT DEFAULT 'GeoFinance Pulse',
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  seo_keywords TEXT DEFAULT '',
  og_image TEXT DEFAULT '',
  canonical_url TEXT DEFAULT '',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- RLS
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read published" ON public.blog_posts FOR SELECT USING (status = 'published');
CREATE POLICY "Auth full access" ON public.blog_posts FOR ALL USING (auth.role() = 'authenticated');

-- Site settings (key-value store)
CREATE TABLE public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Auth modify settings" ON public.site_settings FOR ALL USING (auth.role() = 'authenticated');

-- Media library
CREATE TABLE public.media_files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL DEFAULT '',
  storage_path TEXT NOT NULL DEFAULT '',
  public_url TEXT NOT NULL DEFAULT '',
  alt_text TEXT DEFAULT '',
  size INTEGER DEFAULT 0,
  mime_type TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.media_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read media" ON public.media_files FOR SELECT USING (true);
CREATE POLICY "Auth manage media" ON public.media_files FOR ALL USING (auth.role() = 'authenticated');

-- Default settings
INSERT INTO public.site_settings (key, value) VALUES
('homepage', '{
  "hero": {
    "headline": "Finance for the New Iron Age.",
    "tagline": "Navigating the intersection of sovereign wealth, geopolitical shifts, and monetary systems — for those who think ahead.",
    "cta_text": "Subscribe Free",
    "image": ""
  }
}'::jsonb),
('seo', '{
  "site_title": "GeoFinance Pulse",
  "description": "Independent analysis on geopolitics, sovereign wealth, and global monetary systems.",
  "keywords": "geopolitics, investing, finance, sovereign wealth, macro",
  "og_image": "",
  "twitter_handle": "@geofinancepulse"
}'::jsonb);

-- Storage bucket (run in Supabase dashboard or use this as reference)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);
