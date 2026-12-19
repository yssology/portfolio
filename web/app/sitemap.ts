import type { MetadataRoute } from "next";

const SITE_URL = process.env.SITE_URL ?? "https://alyssa-lee.vercel.app";
const CASES = ["hcp-lookalike", "wesm-forecasting"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/resume`, priority: 0.8 },
    ...CASES.map((slug) => ({ url: `${SITE_URL}/work/${slug}`, priority: 0.7 })),
  ];
}
