// The three sections of the site. Every post belongs to exactly one, set by
// `section:` in its front matter. Topics (cosmology, soccer, GTM...) are tags.
// Accent colors live in src/styles/global.css as --accent-<id>.

export const SECTIONS = [
  {
    id: 'work',
    label: 'Work',
    blurb: 'AI, technology and go-to-market: what I do for a living and what I think about it.',
  },
  {
    id: 'curiosities',
    label: 'Curiosities',
    blurb: 'Cosmology, soccer, politics, horology, finance, poker and whatever else has my attention.',
  },
  {
    id: 'fiction-poetry',
    label: 'Fiction & Poetry',
    blurb: 'Stories and poems.',
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
export type Section = (typeof SECTIONS)[number];

export const SECTION_IDS = SECTIONS.map((s) => s.id) as [SectionId, ...SectionId[]];

export function getSection(id: SectionId): Section {
  return SECTIONS.find((s) => s.id === id)!;
}

export function sectionHref(id: SectionId): string {
  return `/${id}/`;
}
