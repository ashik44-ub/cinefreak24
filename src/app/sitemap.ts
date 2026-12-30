import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { connectDB } from "@/lib/db";
import { Movie } from "@/models/Movie";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/browse`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
  ];
  try {
    await connectDB();
    const [movies, genres] = await Promise.all([
      Movie.find({}, { slug: 1, updatedAt: 1, poster: 1 }).sort({ updatedAt: -1 }).limit(5000).lean(),
      Movie.distinct("genres"),
    ]);
    for (const g of (genres as string[]).filter(Boolean)) {
      entries.push({
        url: `${SITE_URL}/genre/${encodeURIComponent(g.toLowerCase())}`,
        lastModified: now, changeFrequency: "weekly", priority: 0.7,
      });
    }
    for (const m of movies) {
      if (!m.slug) continue;
      entries.push({
        url: `${SITE_URL}/movie/${m.slug}`,
        lastModified: m.updatedAt ? new Date(m.updatedAt) : now,
        changeFrequency: "weekly", priority: 0.8,
        ...(m.poster ? { images: [m.poster] } : {}),
      });
    }
  } catch {
    // DB unavailable: still serve static routes so sitemap never 500s.
  }
  return entries;
}
