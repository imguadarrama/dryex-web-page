import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

// Add new routes here as the site grows.
// No lastModified: a build timestamp changes on every deploy and teaches Google to ignore it.
const routes = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
