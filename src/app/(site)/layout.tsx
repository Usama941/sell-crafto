import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { PageIntroProvider } from "@/components/PageIntro";
import RouteScrollReset from "@/components/RouteScrollReset";
import HeaderMetrics from "@/components/HeaderMetrics";
import Atmosphere from "@/components/interactions/Atmosphere";
import SectionTransitions from "@/components/interactions/SectionTransitions";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteSettings } from "@/lib/content";

export const revalidate = 60;

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <SmoothScrollProvider>
      <PageIntroProvider>
        <RouteScrollReset />
        <HeaderMetrics />
        <Atmosphere />
        <SectionTransitions />
        <AnnouncementBar
          announcement={settings.announcement}
          phone={settings.phone}
        />
        <Navbar phone={settings.phone} />
        <main className="relative z-[2] w-full max-w-full overflow-x-hidden">
          {children}
        </main>
        <div className="relative z-[2] w-full max-w-full overflow-x-hidden">
          <Footer
            email={settings.email}
            phone={settings.phone}
            linkedin_url={settings.linkedin_url}
            instagram_url={settings.instagram_url}
            x_url={settings.x_url}
          />
        </div>
      </PageIntroProvider>
    </SmoothScrollProvider>
  );
}
