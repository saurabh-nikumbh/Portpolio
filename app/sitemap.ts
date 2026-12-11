import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/experience",
    "/projects",
    "/certifications",
    "/contact",
    ...projects.map((project) => `/projects/${project.slug}`)
  ];

  return pages.map((path) => ({
    url: new URL(path, siteUrl).toString()
  }));
}
