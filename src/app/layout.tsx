import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ViewTracker from "@/components/ViewTracker";
import ClickTracker from "@/components/ClickTracker";
import NavigationProgress from "@/components/NavigationProgress";
import { AdBanner, AdScripts } from "@/components/AdSlot";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CineFreak24 — Watch & Download Movies and TV Shows",
    template: "%s | CineFreak24",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "CineFreak24", "movies", "download movies", "watch movies online",
    "TV shows", "latest movies", "trending movies", "movie details",
    "Bangla dubbed movies", "Hindi movies",
  ],
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "CineFreak24 — Watch & Download Movies and TV Shows",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CineFreak24" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CineFreak24 — Watch & Download Movies and TV Shows",
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  other: { "theme-color": "#0d0d10" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/browse?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-night text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ViewTracker />
        <ClickTracker />
        <NavigationProgress />
        <Header />
        <AdBanner slot="headerBanner" className="py-3" />
        <main className="flex-1 w-full">{children}</main>
        <AdBanner slot="footerBanner" className="py-4" />
        <footer className="border-t border-line bg-panel mt-12">
          <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-400">
              <span className="font-bold text-accent">CINEFREAK</span> — Your
              movie download destination.
            </p>
            <p className="text-xs text-zinc-500">
              Movie data &amp; posters provided by TMDB. This product uses the
              TMDB API but is not endorsed or certified by TMDB.
            </p>
          </div>
        </footer>
        <AdScripts />
      </body>
    </html>
  );
}
