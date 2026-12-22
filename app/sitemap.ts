import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origins = ["https://www.awsresidency.com"];
  const paths = ["/", "/about", "/facilities", "/contact", "/members", "/privacy-policy", "/terms-and-conditions"];

  return origins.flatMap((origin) => paths.map((path) => ({
    url: new URL(path, origin).href,
  })));
}
