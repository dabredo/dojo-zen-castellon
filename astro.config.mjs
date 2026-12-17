// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://dojozencastello.es';

/** Build translation pairs & pubDates for blog posts whose ES/CA slugs differ. */
function loadBlogSitemapMap() {
  /** @type {Map<string, { es?: string; ca?: string; pubDate?: string }>} */
  const byKey = new Map();
  for (const lang of /** @type {const} */ (['es', 'ca'])) {
    const dir = path.resolve(`./src/content/blog/${lang}`);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const keyMatch = raw.match(/^translationKey:\s*["']?([^"'\n]+)["']?/m);
      const dateMatch = raw.match(/^pubDate:\s*([0-9]{4}-[0-9]{2}-[0-9]{2})/m);
      const key = (keyMatch ? keyMatch[1].trim() : slug);
      const entry = byKey.get(key) ?? {};
      entry[lang] = lang === 'es' ? `${SITE}/blog/${slug}/` : `${SITE}/ca/blog/${slug}/`;
      if (dateMatch) entry.pubDate = dateMatch[1];
      byKey.set(key, entry);
    }
  }

  /** @type {Map<string, { es?: string; ca?: string; pubDate?: string }>} */
  const byUrl = new Map();
  for (const entry of byKey.values()) {
    if (entry.es) byUrl.set(entry.es, entry);
    if (entry.ca) byUrl.set(entry.ca, entry);
  }
  return byUrl;
}

const blogUrlMap = loadBlogSitemapMap();

export default defineConfig({
  site: SITE,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'ca'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/privacidad'),
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          ca: 'ca-ES',
        },
      },
      serialize(item) {
        const match = blogUrlMap.get(item.url);
        if (match) {
          if (match.pubDate) {
            item.lastmod = match.pubDate;
          }
          if (match.es && match.ca && (!item.links || item.links.length === 0)) {
            item.links = [
              { lang: 'es-ES', url: match.es },
              { lang: 'ca-ES', url: match.ca },
            ];
          }
        }
        return item;
      },
    }),
  ],
});
