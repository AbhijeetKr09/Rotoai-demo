import type { MetadataRoute } from "next";
import { caseStudies, services } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://rotoai.in";
  const fixed = [
    "", "/services", "/products", "/products/daq", "/products/vision", "/products/deployment",
    "/products/setup", "/products/digital-twin", "/case-studies", "/portfolio", "/about", "/feedback", "/contact",
  ];
  const paths = [
    ...fixed,
    ...services.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((c) => `/case-studies/${c.slug}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}` }));
}
