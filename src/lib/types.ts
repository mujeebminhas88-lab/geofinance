export type PostStatus = 'draft' | 'published' | 'archived'

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image: string
  category: string
  tags: string[]
  status: PostStatus
  read_time: number
  author: string
  seo_title: string
  seo_description: string
  seo_keywords: string
  og_image: string
  canonical_url: string
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface MediaFile {
  id: string
  filename: string
  storage_path: string
  public_url: string
  alt_text: string
  size: number
  mime_type: string
  created_at: string
}

export interface HomepageSettings {
  hero: {
    headline: string
    tagline: string
    cta_text: string
    image: string
  }
}

export interface SeoSettings {
  site_title: string
  description: string
  keywords: string
  og_image: string
  twitter_handle: string
}

export interface MailerLiteSubscriber {
  id: string
  email: string
  fields: {
    name?: string
    last_name?: string
  }
  status: 'active' | 'unsubscribed' | 'unconfirmed' | 'bounced' | 'junk'
  subscribed_at: string
  unsubscribed_at: string | null
}

export type Database = {
  public: {
    Tables: {
      blog_posts: {
        Row: BlogPost
        Insert: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<BlogPost, 'id' | 'created_at'>>
        Relationships: []
      }
      site_settings: {
        Row: { key: string; value: unknown; updated_at: string }
        Insert: { key: string; value: unknown }
        Update: { value: unknown }
        Relationships: []
      }
      media_files: {
        Row: MediaFile
        Insert: Omit<MediaFile, 'id' | 'created_at'>
        Update: Partial<Omit<MediaFile, 'id' | 'created_at'>>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
