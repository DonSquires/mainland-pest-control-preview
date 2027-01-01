import type { MetadataRoute } from "next";
import { servicePages } from "@/lib/service-pages";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    ...servicePages.map((service) => `/services/${service.slug}`),
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
