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
  photo?: { src: string; alt: string; caption: string; pos?: string; ratio?: string };
}

export const SECTIONS: Section[] = [
  {
    id: 'work',
    label: 'Work',
    numeral: 'Section I',
    blurb: 'Tech, AI and marketing, from the inside.',
    intro: 'Tech, AI and marketing. Topics from my work at Frugal today as Head of Growth, and from the companies before it, like Klaviyo, Tailscale and Vistaprint.',
    photo: { src: '/images/frugal-booth.jpg', alt: 'Ishan sitting on the floor in front of the Frugal conference booth, smiling, holding up a flyer and reaching back to the counter', caption: 'Manning the Frugal booth.', pos: 'center bottom', ratio: '800 / 1352' },
  },
  {
    id: 'curiosities',
    label: 'Curiosities',
    numeral: 'Section II',
    blurb: 'Politics, finance, poker, chess, soccer, even cosmology.',
    intro: 'Thoughts that would otherwise rot away in my head. Opinion pieces on politics, finance, poker, chess, soccer, even cosmology. You’ll probably find plenty to disagree with.',
    photo: { src: '/images/cusco-hemingway.jpg', alt: 'Ishan reclining on a beanbag in the sun in Cusco, reading a Hemingway paperback', caption: 'Hemingway in Cusco.', pos: 'center 60%', ratio: '4 / 5' },
  },
  {
    id: 'creative',
    label: 'Creative',
    numeral: 'Section III',
    blurb: 'Short fiction, flash fiction and poetry.',
    intro: 'Short fiction, flash fiction and poetry. I’m not very good, but I like doing it anyway.',
    note: 'No AI is used in any of these pieces. Every word is mine.',
    photo: { src: '/images/cafe-reading.jpg', alt: 'An open paperback at a café table with a glass of red wine and a bowl of pasta', caption: 'Where most of it starts.', pos: 'center 60%' },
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
