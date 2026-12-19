import { PROJECTS, STUDIO } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// One-page site: a single URL, with every project and studio image listed so they can appear in image search.
export default function sitemap() {
  const imgs = [
    'portrait', 'portrait2',
    ...PROJECTS.flatMap((p) => [p.cover, ...p.g.flatMap((g) => g[1].map((x) => x[0]))]),
    ...STUDIO.flatMap((s) => s[1].map((x) => x[0])),
  ];
  const unique = [...new Set(imgs)].map((n) => `${SITE_URL}/img/${n}.jpg`);
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: unique,
    },
  ];
}
