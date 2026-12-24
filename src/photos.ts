import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/*.jpg', { eager: true });

export function photo(name: string): ImageMetadata {
  const file = files[`./assets/${name}.jpg`];
  if (!file) throw new Error(`Photo introuvable : ${name}`);
  return file.default;
}
