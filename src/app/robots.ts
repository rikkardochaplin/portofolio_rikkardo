import type { MetadataRoute } from "next";
import { PORTFOLIO_META } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${PORTFOLIO_META.domain}/sitemap.xml`,
  };
}
