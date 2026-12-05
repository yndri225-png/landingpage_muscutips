import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://eclore-coaching.com";

  const staticRoutes = [
    "",
    "/a-propos",
    "/accompagnements",
    "/blog",
    "/contact",
    "/reserver",
    "/reserver/seance-clarte",
    "/reserver/programme-eclosion",
    "/reserver/accompagnement-transformation",
    "/mentions-legales",
    "/politique-de-confidentialite",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : new Date(),
  }));

  return [...staticRoutes, ...blogRoutes];
}
