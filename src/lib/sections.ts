// The three sections of the site. Every post belongs to exactly one, set by
// `section:` in its front matter. Topics (cosmology, soccer, GTM...) are tags.
// Accent colors live in src/styles/global.css as --accent-<id>.

export interface Section {
  id: 'work' | 'curiosities' | 'fiction-poetry';
  label: string;
  /** Small label on the section page, e.g. "Section II". */
  numeral: string;
  /** One line under the section name on the home page strips. */
  blurb: string;
  /** Longer intro on the section page. */
  intro: string;
  /** Optional taped photo on the section page. Put the file in public/images/. */
  photo?: { src: string; alt: string; caption: string };
}

export const SECTIONS: Section[] = [
  {
    id: 'work',
    label: 'Work',
    numeral: 'Section I',
    blurb: 'AI, technology and go-to-market, from the inside.',
    intro: 'Essays and op-eds on AI, technology and go-to-market: what I do for a living, and what I think about it.',
  },
  {
    id: 'curiosities',
    label: 'Curiosities',
    numeral: 'Section II',
    blurb: 'Cosmology, soccer, politics, watches, markets, poker.',
    intro: 'General-interest pieces on whatever has my attention: the universe, the beautiful game, politics, watches, markets and poker.',
    photo: { src: '/images/machu-picchu.jpg', alt: 'Ishan looking up at the peaks above Machu Picchu', caption: 'Machu Picchu. Rabbit holes, mostly.' },
  },
  {
    id: 'fiction-poetry',
    label: 'Fiction & Poetry',
    numeral: 'Section III',
    blurb: 'Short stories, flash fiction and poems.',
    intro: 'Short stories, flash fiction and poems: where I practise saying things I can’t put in a memo.',
  },
];

export type SectionId = Section['id'];

export const SECTION_IDS = ['work', 'curiosities', 'fiction-poetry'] as const satisfies readonly SectionId[];

export function getSection(id: SectionId): Section {
  return SECTIONS.find((s) => s.id === id)!;
}

export function sectionHref(id: SectionId): string {
  return `/${id}/`;
}
