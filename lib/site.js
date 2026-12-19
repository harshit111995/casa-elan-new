// The site's public address, used for the sitemap, robots.txt and share previews.
// Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://thecasaelan.com) once a custom domain is connected.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://the-casa-elan-website.vercel.app').replace(/\/$/, '');
