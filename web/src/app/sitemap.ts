import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://perxain.com/" },
    { url: "https://perxain.com/auth/login" },
    { url: "https://perxain.com/auth/signup" },
  ];
}
