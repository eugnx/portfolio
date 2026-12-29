import type { MetadataRoute } from "next";
import { siteUrl, workProjects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, ...workProjects.map(project => ({ url: `${siteUrl}/projects/${project.id}` }))];
}
