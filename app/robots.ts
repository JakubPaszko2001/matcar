import { site } from "@/content/config";

export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site}/sitemap.xml` };
}
