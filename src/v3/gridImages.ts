import type { PostItem } from './types';

// Dynamically import all images in src/assets/grid_images/
// Vite automatically updates this list whenever files are added or deleted!
const imageModules = import.meta.glob<{ default: string }>(
  '../assets/grid_images/*.{png,jpg,jpeg,jfif,webp,svg,gif,PNG,JPG,JPEG,JFIF,WEBP,SVG}',
  { eager: true }
);

function formatTitle(filename: string): string {
  // Strip extension and path
  const name = filename.split('/').pop()?.split('\\').pop()?.replace(/\.[^/.]+$/, '') || 'Image';
  // Clean up punctuation
  return name
    .replace(/[_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function loadGridImages(): PostItem[] {
  const entries = Object.entries(imageModules);

  if (entries.length === 0) {
    return [];
  }

  return entries.map(([filepath, mod], index) => {
    const rawUrl = typeof mod === 'string' ? mod : mod.default;
    const title = formatTitle(filepath);
    
    return {
      id: `grid-img-${index}-${title.toLowerCase().replace(/\s+/g, '-')}`,
      title: title || `Photo #${index + 1}`,
      image: rawUrl,
      category: 'Visual Gallery',
      likes: 800 + (index * 137) % 1900,
      date: 'OCTOBER 1998',
      caption: `Asset stored in src/assets/grid_images/${filepath.split('/').pop()}. Automatically mounted by Instagram.exe.`,
      tags: ['#Gallery', '#Retro95', '#Design', '#Portfolio'],
    };
  });
}
