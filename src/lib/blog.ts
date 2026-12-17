import rss from '@astrojs/rss';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTIONS, SITE_TITLE, type Lang } from '../consts';
import { localePath } from '../i18n/translations';

export function getPostSlug(id: string): string {
  return id.split('/').pop()!;
}

export async function getPostsByLang(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => data.lang === lang);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function buildBlogStaticPaths(lang: Lang) {
  const otherLang: Lang = lang === 'es' ? 'ca' : 'es';
  const [posts, otherPosts] = await Promise.all([
    getPostsByLang(lang),
    getPostsByLang(otherLang),
  ]);

  const otherSlugByKey = new Map(
    otherPosts.map((p) => [p.data.translationKey ?? getPostSlug(p.id), getPostSlug(p.id)])
  );

  return posts.map((post, index) => {
    const slug = getPostSlug(post.id);
    const key = post.data.translationKey ?? slug;
    const otherSlug = otherSlugByKey.get(key);
    return {
      params: { slug },
      props: {
        post,
        prevPost: posts[index + 1] ?? null,
        nextPost: posts[index - 1] ?? null,
        alternateHref: otherSlug
          ? localePath(otherLang, `/blog/${otherSlug}`)
          : localePath(otherLang, '/blog'),
      },
    };
  });
}

export async function buildBlogRss(lang: Lang, context: APIContext) {
  const posts = await getPostsByLang(lang);
  return rss({
    title: `${SITE_TITLE} — Blog (${lang.toUpperCase()})`,
    description: SITE_DESCRIPTIONS[lang],
    site: context.site ?? 'https://dojozencastello.es',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `${localePath(lang, `/blog/${getPostSlug(post.id)}`)}/`,
    })),
  });
}
