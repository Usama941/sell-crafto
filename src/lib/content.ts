import "server-only";

import { cache } from "react";
import { createServerSupabase } from "@/lib/supabase/server";
import { CASE_STUDIES, type CaseStudy } from "@/data/caseStudies";
import { CLIENT_LOGOS } from "@/data/clients";
import { POSTS, type Post as SeedPost } from "@/data/posts";
import { FALLBACK_SERVICES } from "@/data/services";
import { FALLBACK_STATS } from "@/data/stats";
import {
  FALLBACK_SECTIONS,
  SECTION_SLUGS,
  isSectionSlug,
  type SectionCopy,
} from "@/data/sections";
import type {
  Client,
  PageContent,
  Post as DbPost,
  Project,
  Section,
  Service,
  Stat,
} from "@/lib/types";
import {
  FALLBACK_SITE_SETTINGS,
  type LogoItem,
  type PublicSiteSettings,
} from "@/lib/site";

export type { LogoItem, PublicSiteSettings } from "@/lib/site";
export { FALLBACK_SITE_SETTINGS, phoneHref } from "@/lib/site";
export type { SectionCopy, SectionSlug } from "@/data/sections";
export { FALLBACK_SECTIONS, SECTION_LABELS, SECTION_SLUGS } from "@/data/sections";

export const FALLBACK_CLIENT_LOGOS: LogoItem[] = CLIENT_LOGOS.map((logo) => ({
  name: logo.name,
  src: logo.src,
}));

function nonempty(value: string | null | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter((s) => s.trim());
  if (typeof value === "string" && value.trim()) return [value];
  return [];
}

function asResults(value: unknown): CaseStudy["results"] {
  if (!Array.isArray(value)) return [];
  return value
    .map((row) => {
      const item = row as { label?: unknown; value?: unknown };
      return {
        label: String(item?.label ?? "").trim(),
        value: String(item?.value ?? "").trim(),
      };
    })
    .filter((row) => row.label || row.value);
}

function toCaseStudy(row: Project): CaseStudy {
  const quoteText = row.quote_text?.trim();
  return {
    slug: row.slug,
    name: row.name,
    category: row.category,
    badge: row.badge,
    cover: row.cover_url?.trim() || "/work/01.svg",
    summary: row.summary,
    challenge: asStringList(row.challenge),
    approach: asStringList(row.approach),
    results: asResults(row.results),
    quote: quoteText
      ? { text: quoteText, author: row.quote_author?.trim() || "" }
      : undefined,
  };
}

function formatPostDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function toSeedPost(row: DbPost): SeedPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    cover: row.cover_url?.trim() || undefined,
    readingTime: row.reading_time?.trim() || "",
    date: formatPostDate(row.published_at),
    body: asStringList(row.body),
  };
}

async function withSupabase<T>(
  fn: (
    supabase: Awaited<ReturnType<typeof createServerSupabase>>,
  ) => Promise<T | null | undefined>,
): Promise<T | null> {
  try {
    const supabase = await createServerSupabase();
    return (await fn(supabase)) ?? null;
  } catch {
    return null;
  }
}

export const getSiteSettings = cache(async (): Promise<PublicSiteSettings> => {
  const data = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("site_settings")
      .select(
        "email, phone, announcement, linkedin_url, instagram_url, x_url",
      )
      .eq("id", 1)
      .maybeSingle();
    if (error) return null;
    return data;
  });

  if (!data) return FALLBACK_SITE_SETTINGS;

  return {
    email: nonempty(data.email, FALLBACK_SITE_SETTINGS.email),
    phone: nonempty(data.phone, FALLBACK_SITE_SETTINGS.phone),
    announcement: nonempty(
      data.announcement,
      FALLBACK_SITE_SETTINGS.announcement,
    ),
    linkedin_url: nonempty(
      data.linkedin_url,
      FALLBACK_SITE_SETTINGS.linkedin_url,
    ),
    instagram_url: nonempty(
      data.instagram_url,
      FALLBACK_SITE_SETTINGS.instagram_url,
    ),
    x_url: nonempty(data.x_url, FALLBACK_SITE_SETTINGS.x_url),
  };
});

export const getClients = cache(async (): Promise<LogoItem[]> => {
  const rows = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("clients")
      .select("id, name, logo_url, sort_order, is_active")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error) return null;
    return (data ?? []) as Pick<
      Client,
      "id" | "name" | "logo_url" | "sort_order" | "is_active"
    >[];
  });

  const logos = (rows ?? [])
    .map((row) => ({
      name: row.name,
      src: row.logo_url?.trim() ?? "",
    }))
    .filter((row) => row.src);

  return logos.length ? logos : FALLBACK_CLIENT_LOGOS;
});

export const getProjects = cache(async (): Promise<CaseStudy[]> => {
  const rows = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, slug, name, category, badge, cover_url, summary, challenge, approach, results, quote_text, quote_author, is_published, sort_order",
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error) return null;
    return (data ?? []) as Project[];
  });

  if (!rows?.length) return CASE_STUDIES;
  return rows.map(toCaseStudy);
});

export const getProjectBySlug = cache(
  async (slug: string): Promise<CaseStudy | undefined> => {
    const projects = await getProjects();
    return projects.find((project) => project.slug === slug);
  },
);

export const getPosts = cache(async (): Promise<SeedPost[]> => {
  const rows = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("posts")
      .select(
        "id, slug, title, excerpt, category, cover_url, body, reading_time, is_published, published_at",
      )
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (error) return null;
    return (data ?? []) as DbPost[];
  });

  if (!rows?.length) return POSTS;
  return rows.map(toSeedPost);
});

export const getPostBySlug = cache(
  async (slug: string): Promise<SeedPost | undefined> => {
    const posts = await getPosts();
    return posts.find((post) => post.slug === slug);
  },
);

function toService(row: Service): Service {
  return {
    ...row,
    title: row.title,
    summary: row.summary ?? "",
    highlight: row.highlight?.trim() || null,
    cover_url: row.cover_url?.trim() || null,
    body: asStringList(row.body),
  };
}

export const getServices = cache(async (): Promise<Service[]> => {
  const rows = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("services")
      .select(
        "id, slug, title, summary, highlight, body, cover_url, sort_order, is_published, updated_at",
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error) return null;
    return (data ?? []) as Service[];
  });

  if (!rows?.length) return FALLBACK_SERVICES;
  return rows.map(toService);
});

export const getServiceBySlug = cache(
  async (slug: string): Promise<Service | undefined> => {
    const services = await getServices();
    return services.find((service) => service.slug === slug);
  },
);

export const getSection = cache(async (slug: string): Promise<SectionCopy> => {
  const fallback = isSectionSlug(slug)
    ? FALLBACK_SECTIONS[slug]
    : { slug, eyebrow: "", heading: "", subheading: "" };

  const row = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("sections")
      .select("slug, eyebrow, heading, subheading")
      .eq("slug", slug)
      .maybeSingle();
    if (error) return null;
    return data as Pick<
      Section,
      "slug" | "eyebrow" | "heading" | "subheading"
    > | null;
  });

  return {
    slug,
    eyebrow: nonempty(row?.eyebrow, fallback.eyebrow),
    heading: nonempty(row?.heading, fallback.heading),
    subheading: nonempty(row?.subheading, fallback.subheading),
  };
});

export const getSections = cache(async (): Promise<SectionCopy[]> => {
  return Promise.all(SECTION_SLUGS.map((slug) => getSection(slug)));
});

function toStat(row: Stat): Stat {
  return {
    ...row,
    value: Number(row.value),
    decimals: Number.isFinite(Number(row.decimals)) ? Number(row.decimals) : 0,
    prefix: row.prefix ?? "",
    magnitude: row.magnitude ?? "",
    unit: row.unit ?? "",
    label: row.label ?? "",
    sort_order: Number(row.sort_order) || 0,
  };
}

export type ResultsContent = {
  eyebrow: string;
  heading: string;
  subheading: string;
  stats: Stat[];
};

export const getResultsContent = cache(async (): Promise<ResultsContent> => {
  const [section, rows] = await Promise.all([
    getSection("results"),
    withSupabase(async (supabase) => {
      const { data, error } = await supabase
        .from("stats")
        .select(
          "id, label, value, decimals, prefix, magnitude, unit, sort_order, updated_at",
        )
        .order("sort_order", { ascending: true });
      if (error) return null;
      return (data ?? []) as Stat[];
    }),
  ]);

  const stats = rows?.length ? rows.map(toStat) : FALLBACK_STATS;

  return {
    eyebrow: section.eyebrow,
    heading: section.heading,
    subheading: section.subheading,
    stats,
  };
});

export type PrivacyContent = {
  title: string;
  subtitle: string;
  body: string[];
  fromDatabase: boolean;
};

export const FALLBACK_PRIVACY: PrivacyContent = {
  title: "Privacy Policy",
  subtitle: "How Sell Crafto collects, uses, and protects your information.",
  body: [],
  fromDatabase: false,
};

export const getPrivacyPage = cache(async (): Promise<PrivacyContent> => {
  const row = await withSupabase(async (supabase) => {
    const { data, error } = await supabase
      .from("pages")
      .select("slug, title, subtitle, body")
      .eq("slug", "privacy")
      .maybeSingle();
    if (error) return null;
    return data as Pick<PageContent, "slug" | "title" | "subtitle" | "body"> | null;
  });

  const body = asStringList(row?.body);
  if (!row || !body.length) {
    return {
      ...FALLBACK_PRIVACY,
      title: nonempty(row?.title, FALLBACK_PRIVACY.title),
      subtitle: nonempty(row?.subtitle, FALLBACK_PRIVACY.subtitle),
    };
  }

  return {
    title: nonempty(row.title, FALLBACK_PRIVACY.title),
    subtitle: nonempty(row.subtitle, FALLBACK_PRIVACY.subtitle),
    body,
    fromDatabase: true,
  };
});
