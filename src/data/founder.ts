import { BadgeCheck, BookOpenCheck, ChartScatter, Presentation } from 'lucide-react';

/** Founder facts, taken from https://lohannitin.github.io. Name and degree are in siteConfig.ts. */
export const FOUNDER = {
  bio: 'An applied mathematician who studies extreme rainfall over India and the Himalaya. The Ph.D. thesis was defended in January 2026, so supervisor comments, reviewer reports and the viva are recent first-hand experience.',
  facts: [
    {
      icon: BookOpenCheck,
      colour: 'bg-[#CF2F66]',
      title: '8 journal articles',
      detail: 'Also 4 conference papers and book chapters.',
    },
    {
      icon: ChartScatter,
      colour: 'bg-[#2566C8]',
      title: '75 years of data analysed',
      detail: 'Daily rainfall over India, for a 2026 paper in Atmosphere.',
    },
    {
      icon: BadgeCheck,
      colour: 'bg-[#0F7F66]',
      title: 'CSIR-UGC NET and GATE',
      detail: 'NET in Mathematical Sciences (2019 and 2022), GATE in Mathematics (2022).',
    },
    {
      icon: Presentation,
      colour: 'bg-[#B86E00]',
      title: '100+ students taught',
      detail: 'Engineering mathematics for undergraduates, as an Assistant Professor.',
    },
  ],
  /** First-author papers only. */
  papers: [
    { journal: 'Atmosphere', year: 2026, href: 'https://doi.org/10.3390/atmos17090892' },
    { journal: 'Earth Systems and Environment', year: 2025, href: 'https://doi.org/10.1007/s41748-025-00706-y' },
    { journal: 'Geomatics, Natural Hazards and Risk', year: 2025, href: 'https://doi.org/10.1080/19475705.2024.2446589' },
    { journal: 'Sustainability', year: 2025, href: 'https://doi.org/10.3390/su17052115' },
  ],
  profiles: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=yQdDY5QAAAAJ&hl=en' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0003-4967-3313' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nitinlohan/' },
    { label: 'Website and CV', href: 'https://lohannitin.github.io/' },
  ],
};
