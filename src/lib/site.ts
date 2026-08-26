export type PublicSiteSettings = {
  email: string;
  phone: string;
  announcement: string;
  linkedin_url: string;
  instagram_url: string;
  x_url: string;
};

export type LogoItem = {
  name: string;
  src: string;
};

export const FALLBACK_SITE_SETTINGS: PublicSiteSettings = {
  email: "hello@sellcrafto.com",
  phone: "+1 (555) 000-1234",
  announcement: "Free Amazon growth audit → See your next big move",
  linkedin_url: "https://linkedin.com",
  instagram_url: "https://instagram.com",
  x_url: "https://x.com",
};

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
