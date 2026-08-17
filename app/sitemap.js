import { services, site } from "@/lib/content";

export default function sitemap() {
  const paths = [
    "",
    "/services",
    "/about",
    "/results",
    "/pricing",
    "/contact",
    "/privacy",
    "/terms",
    ...services.map((s) => `/services/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
