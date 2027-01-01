import type { MetadataRoute } from "next";
import { chartEnd } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: `${chartEnd}-01` }];
}
