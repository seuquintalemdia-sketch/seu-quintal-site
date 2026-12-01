import type { MetadataRoute } from "next";
import { EMPRESA } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/__forms.html"] }], sitemap: `${EMPRESA.site}/sitemap.xml` };
}
