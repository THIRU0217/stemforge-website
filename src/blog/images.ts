/** Article pictures are the AI illustrations already on the site, always shown with their label. */
const files = import.meta.glob<string>('../assets/ai/*.webp', { eager: true, import: 'default' });

export const blogImage = (name: string) => files[`../assets/ai/${name}.webp`];
