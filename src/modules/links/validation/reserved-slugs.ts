export const RESERVED_SLUGS = new Set([
  "admin", "dashboard", "auth", "api", "settings", "support", "help",
  "pricing", "blog", "contact", "demo", "www", "mail", "ftp", "root",
  "system", "ndeletik", "yekola", "staff", "team", "security", "app",
  "new", "edit", "profile", "profiles", "links", "stats", "analytics",
  "confidentialite", "conditions", "legal",
]);

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.toLowerCase());
}
