import { MetadataRoute } from "next";
import { articles } from "@/data/articles";

const baseUrl = "https://istoselides-crete.gr";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = ["", "/arthra"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.9,
  }));

  const postRoutes: MetadataRoute.Sitemap = articles.map((post) => ({
    url: `${baseUrl}/arthra/${post.slug}`,
    lastModified: new Date(post.updatedDate || post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...postRoutes];
}
