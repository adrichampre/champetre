import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/*.{jpg,webp}', { eager: true });

export function photo(name: string): ImageMetadata {
  const file = files[`./assets/${name}.jpg`] ?? files[`./assets/${name}.webp`];
  if (!file) throw new Error(`Photo introuvable : ${name}`);
  return file.default;
}
