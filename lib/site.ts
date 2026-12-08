// The public address of the site. Used for the share preview image, sitemap and structured data.
// Set NEXT_PUBLIC_SITE_URL (for example https://eliteverse.agency) once you have a domain.
// On Vercel it falls back to the production URL automatically.
const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteUrl = fromEnv || fromVercel || "http://localhost:3000";
