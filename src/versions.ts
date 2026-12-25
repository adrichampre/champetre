/** Les deux versions du site, publiées ensemble pour recueillir des avis. */
export type Version = 'a' | 'b';

const folders: Record<Version, string> = { a: '', b: 'v2/' };
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const versionHref = (version: Version, lang: 'fr' | 'en', slug: string) =>
  `${base}${folders[version]}${lang === 'en' ? 'en/' : ''}${slug}.html`;
