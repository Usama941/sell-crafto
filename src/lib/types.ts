export type ResultItem = {
  label: string;
  value: string;
};

export type SiteSettings = {
  id: string;
  email: string;
  phone: string;
  announcement: string;
  linkedin_url: string;
  instagram_url: string;
  x_url: string;
  updated_at?: string | null;
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  category: string;
  badge: string;
  cover_url: string;
  summary: string;
  challenge: string[];
  approach: string[];
  results: ResultItem[];
  quote_text: string | null;
  quote_author: string | null;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string | null;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_url: string | null;
  body: string[];
  reading_time: string;
  is_published: boolean;
  published_at: string | null;
  created_at?: string;
  updated_at?: string | null;
};

export type Client = {
  id: string;
  name: string;
  logo_url: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string | null;
};

export type PageContent = {
  slug: string;
  title: string;
  subtitle: string | null;
  body: string[] | string;
  updated_at?: string | null;
};
