/**
 * The site's line icon set: simple strokes on a 32x32 grid.
 * Drawn for Nila to match the approved mockup. No icon library.
 * Rendered by src/components/Icon.astro using `currentColor`,
 * so the icon takes the text colour of whatever contains it.
 *
 * To add an icon: add one entry here (inner SVG markup only), keep the
 * same 32x32 grid and stroke style, and note it in DESIGN.md.
 */
export const icons = {
  'arrow-right': '<path d="M7 16h18M18 9l7 7-7 7"/>',
  calendar: '<rect x="5" y="7" width="22" height="20" rx="2"/><path d="M5 13h22M11 4v6M21 4v6"/>',
  close: '<path d="M8 8l16 16M24 8L8 24"/>',
  mail: '<rect x="5" y="8" width="22" height="16" rx="2"/><path d="M5 9l11 8 11-8"/>',
  'map-pin': '<path d="M16 28s-8-8-8-14a8 8 0 0 1 16 0c0 6-8 14-8 14z"/><circle cx="16" cy="14" r="3"/>',
  menu: '<path d="M5 9h22M5 16h22M5 23h22"/>',
  phone: '<path d="M8 5h4l2 6-3 2a14 14 0 0 0 8 8l2-3 6 2v4a2 2 0 0 1-2 2A21 21 0 0 1 6 7a2 2 0 0 1 2-2z"/>',
  plus: '<path d="M16 7v18M7 16h18"/>',
  user: '<circle cx="16" cy="11" r="5"/><path d="M6 27c1.5-5 5.5-8 10-8s8.5 3 10 8"/>',
} as const;

/** Filled icons (drawn with fill instead of stroke). */
export const filledIcons = {
  star: '<path d="M16 3l3.8 7.9 8.6 1.2-6.2 6 1.5 8.6L16 22.6l-7.7 4.1 1.5-8.6-6.2-6 8.6-1.2z"/>',
} as const;

export type IconName = keyof typeof icons | keyof typeof filledIcons;

/** All icon names, for validating content files. */
export const iconNames = [...Object.keys(icons), ...Object.keys(filledIcons)] as [IconName, ...IconName[]];
