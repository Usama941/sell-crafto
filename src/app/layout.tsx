import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import SafeDomPatch from "@/components/SafeDomPatch";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
  weight: ["500", "600", "700", "800"],
  adjustFontFallback: true,
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const siteTitle = "Sell Crafto — We grow Amazon brands";
const siteDescription =
  "Sell Crafto optimizes your Amazon product listings to convert, then scales you with reviews, paid ads, and high-converting creative.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sellcrafto.com"),
  title: {
    default: siteTitle,
    template: "%s · Sell Crafto",
  },
  description: siteDescription,
  applicationName: "Sell Crafto",
  keywords: [
    "Amazon agency",
    "product listing optimization",
    "Amazon PPC",
    "Amazon SEO",
    "Sell Crafto",
  ],
  authors: [{ name: "Sell Crafto" }],
  creator: "Sell Crafto",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sellcrafto.com",
    siteName: "Sell Crafto",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F4FF",
  colorScheme: "light dark",
};

const themeInitScript = `
(function(){
  try {
    var key = 'sell-crafto-theme';
    var stored = localStorage.getItem(key);
    // Default is always light — never follow OS preference
    var theme = stored === 'dark' ? 'dark' : 'light';
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preload"
          href="/logo.png"
          as="image"
          type="image/png"
        />
        <link
          rel="preload"
          href="/hero-box.svg"
          as="image"
          type="image/svg+xml"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased transition-theme duration-300">
        <SafeDomPatch />
        <noscript>
          <style>{`
            .st-reveal, .st-reveal-heading [data-word], #work li {
              opacity: 1 !important;
              visibility: visible !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
