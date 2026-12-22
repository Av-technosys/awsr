import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://awsresidency.com";
  return ["/", "/about", "/facilities", "/contact", "/members", "/privacy-policy", "/terms-and-conditions"].map((path) => ({
    url: new URL(path, origin).href,
  }));
}
