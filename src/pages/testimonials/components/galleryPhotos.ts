// Real session photos from STEMForge, stored as WebP in two sizes.
const files = import.meta.glob<string>('../../../assets/photos/gallery/*.webp', { eager: true, import: 'default' });
const url = (name: string) => files[`../../../assets/photos/gallery/${name}.webp`];

const SIZES: Record<string, [number, number]> = {
  '03': [1200, 675], '04': [1200, 902], '05': [1200, 902], '11': [1200, 538], '13': [900, 1200], award: [1200, 800],
};

export const photo = (name: string) => {
  const [width, height] = SIZES[name] ?? [1200, 900];
  return { src: url(name), small: url(`${name}-sm`), width, height };
};
