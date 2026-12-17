import type { APIContext } from 'astro';
import { buildBlogRss } from '../../lib/blog';

export const GET = (context: APIContext) => buildBlogRss('ca', context);
