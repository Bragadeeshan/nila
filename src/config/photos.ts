/**
 * Photo lookup for image slots.
 *
 * Every photo the site can show lives in src/assets/images/ (sub-folders allowed).
 * Pages ask for a photo by file name, e.g. photo('services/refinancing.jpg').
 * If the file exists it is used (optimised automatically at build time);
 * if not, the slot shows a labelled placeholder saying which file to add.
 * So adding a photo is just: drop the file in with the expected name and rebuild.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

const extensions = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

/**
 * Returns the photo at src/assets/images/<path>, or undefined if it has not been added yet.
 * The file type doesn't matter: asking for "services/refinancing.jpg" also finds
 * refinancing.avif, .webp, .png or .jpeg (browsers often save photos as AVIF or WebP).
 */
export function photo(path: string): ImageMetadata | undefined {
  const base = path.replace(/\.[a-z]+$/i, '');
  for (const ext of extensions) {
    const found = files[`../assets/images/${base}.${ext}`];
    if (found) return found.default;
  }
  return undefined;
}
