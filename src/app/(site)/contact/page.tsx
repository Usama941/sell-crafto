import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import { getSiteSettings } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your store and we'll reply within one business day.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Contact"
        title="Let's grow your store"
        subtitle="Tell us about your store and we'll reply within one business day."
      />
      <Contact
        email={settings.email}
        linkedin_url={settings.linkedin_url}
        instagram_url={settings.instagram_url}
        x_url={settings.x_url}
      />
    </div>
  );
}
