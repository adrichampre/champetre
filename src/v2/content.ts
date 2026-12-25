// Mêmes textes et mêmes prix que la version A (src/content.ts) ; seules les adresses des pages changent.
import type { Lang, Slug } from '@/content';
import { versionHref } from '@/versions';

export * from '@/content';
export const href = (lang: Lang, slug: Slug) => versionHref('b', lang, slug);
