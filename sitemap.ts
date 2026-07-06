import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

// Regenerates automatically as new services/case studies/posts are added —
// nothing here needs to change when content grows.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, caseStudies, posts] = await Promise.all([
    db.service.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    db.caseStudy.findMany({ where: { published: true }, select: { slug: true, createdAt: true } }),
    db.blogPost.findMany({ where: { published: true }, select: { slug: true, publishedAt: true } }),
  ]);

  const staticRoutes = ["", "/services", "/work", "/blog", "/about", "/contact", "/pricing"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: s.updatedAt,
  }));

  const caseStudyRoutes = caseStudies.map((c) => ({
    url: `${SITE_URL}/work/${c.slug}`,
    lastModified: c.createdAt,
  }));

  const blogRoutes = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.publishedAt ?? new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseStudyRoutes, ...blogRoutes];
}
