import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import { getSection, getSiteSettings } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your store and we'll reply within one business day.",
};

export default async function ContactPage() {
  const [settings, section] = await Promise.all([
    getSiteSettings(),
    getSection("contact"),
  ]);

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={section.eyebrow}
        title={section.heading}
        subtitle={section.subheading}
      />
      <Contact
        email={settings.email}
        linkedin_url={settings.linkedin_url}
        instagram_url={settings.instagram_url}
        x_url={settings.x_url}
        eyebrow={section.eyebrow}
        heading={section.heading}
      />
    </div>
  );
}
