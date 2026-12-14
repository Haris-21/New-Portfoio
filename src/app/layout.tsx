import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { getSiteSettings } from "@/lib/portfolio-data";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    metadataBase: new URL(s.metaUrl),
    title: {
      default: s.metaTitle,
      template: `%s | ${s.name}`,
    },
    description: s.metaDescription,
    keywords: s.metaKeywords,
    authors: [{ name: s.name, url: s.metaUrl }],
    creator: s.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: s.metaLocale,
      url: s.metaUrl,
      title: s.metaTitle,
      description: s.metaDescription,
      siteName: s.name,
      images: [{ url: s.metaOgImage, width: 1200, height: 630, alt: s.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: s.metaTitle,
      description: s.metaDescription,
      images: [s.metaOgImage],
    },
    icons: {
      icon: "/favicon.ico",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F0E6" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0F0F" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const s = await getSiteSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runtime override sourced from the site_settings row (admin-editable
            via the theme settings screen). NOTE: --primary / --ring
            intentionally aren't overridden here, because in this monochrome
            design "primary" is the ink↔cream pairing that must invert
            between light and dark mode (see :root / .dark in globals.css).
            Forcing one fixed value here would break that contrast in one
            mode. themeAccentColor still applies uniformly since it's a
            secondary, mode-agnostic tone. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--radius:${s.themeRadius};--accent:${s.themeAccentColor};}`,
          }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${s.name} — Blog RSS`}
          href="/rss.xml"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme={s.themeDefaultMode}
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
