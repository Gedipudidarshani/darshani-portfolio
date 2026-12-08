import type { MetadataRoute } from "next";
import { profile } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? profile.links.live;
  return [{ url: base, changeFrequency: "monthly", priority: 1 }];
}
