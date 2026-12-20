// The three sections of the site. Every post belongs to exactly one, set by
// `section:` in its front matter. Topics (cosmology, soccer, GTM...) are tags.
// Accent colors live in src/styles/global.css as --accent-<id>.

export interface Section {
  id: 'work' | 'curiosities' | 'creative';
  label: string;
  /** Small label on the section page, e.g. "Section II". */
  numeral: string;
  /** One line under the section name on the home page strips. */
  blurb: string;
  /** Longer intro on the section page. */
  intro: string;
  /** Optional handwritten note under the intro on the section page. */
  note?: string;
  /** Optional taped photo on the section page. Put the file in public/images/. */
  photo?: { src: string; alt: string; caption: string };
}

export const SECTIONS: Section[] = [
  {
    id: 'work',
    label: 'Work',
    numeral: 'Section I',
    blurb: 'Tech, AI and marketing, from the inside.',
    intro: 'Tech, AI and marketing. Topics from my work at Frugal today as Head of Growth, and from the companies before it, like Klaviyo, Tailscale and Vistaprint.',
  },
  {
    id: 'curiosities',
    label: 'Curiosities',
    numeral: 'Section II',
    blurb: 'Politics, finance, poker, chess, soccer, even cosmology.',
    intro: 'Thoughts that would otherwise rot away in my head. Opinion pieces on politics, finance, poker, chess, soccer, even cosmology. You’ll probably find plenty to disagree with.',
    photo: { src: '/images/machu-picchu.jpg', alt: 'Ishan looking up at the peaks above Machu Picchu', caption: 'Machu Picchu. Rabbit holes, mostly.' },
  },
  {
    id: 'creative',
    label: 'Creative',
    numeral: 'Section III',
    blurb: 'Short fiction, flash fiction and poetry.',
    intro: 'Short fiction, flash fiction and poetry. I’m not very good, but I like doing it anyway.',
    note: 'No AI is used in any of these pieces. Every word is mine.',
  },
];

export type SectionId = Section['id'];

export const SECTION_IDS = ['work', 'curiosities', 'creative'] as const satisfies readonly SectionId[];

export function getSection(id: SectionId): Section {
  return SECTIONS.find((s) => s.id === id)!;
}

export function sectionHref(id: SectionId): string {
  return `/${id}/`;
}
