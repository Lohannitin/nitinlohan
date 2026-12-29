import type { ServiceId } from '../siteConfig';

export interface ServiceDefinition {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  stuckPrompt: string;
  description: string;
  deliverableSummary: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'editing',
    number: '01',
    title: 'Thesis and paper editing',
    shortTitle: 'Thesis & paper editing',
    stuckPrompt: 'My supervisor says the writing is not clear.',
    description:
      'Language, structure and argument, with every change tracked and the reason noted in the margin.',
    deliverableSummary: 'Tracked Word or LaTeX diff file, clean copy and margin notes.',
  },
  {
    id: 'similarity',
    number: '02',
    title: 'Similarity report correction',
    shortTitle: 'Similarity report correction',
    stuckPrompt: 'My similarity report is too high.',
    description:
      'We go through your Turnitin, iThenticate or DrillBit report match by match, separate references and standard phrases from real overlap, and fix the overlap through citation, quotation or rewriting that you approve.',
    deliverableSummary: 'Match-by-match table plus tracked revisions for your approval.',
  },
  {
    id: 'analysis',
    number: '03',
    title: 'Data analysis and figures',
    shortTitle: 'Data analysis & figures',
    stuckPrompt: 'I have data but I am not sure which test to use.',
    description:
      'Statistics, modelling and publication-quality figures in Python. You get the code, the output and a walkthrough, so you can defend the method yourself.',
    deliverableSummary: 'Commented Python scripts, figures (SVG/PDF/300 DPI) and method walkthrough.',
  },
  {
    id: 'journal',
    number: '04',
    title: 'Journal selection and submission',
    shortTitle: 'Journal selection & submission',
    stuckPrompt: 'I do not know which journal to choose.',
    description:
      'Shortlist by scope, indexing and fees, predatory-journal check, formatting, cover letter, and help with replies to reviewers.',
    deliverableSummary: 'Verified journal shortlist, cover letter draft and reviewer-response structure.',
  },
  {
    id: 'formatting',
    number: '05',
    title: 'Formatting and LaTeX',
    shortTitle: 'Formatting & LaTeX',
    stuckPrompt: 'The university format is taking forever.',
    description:
      'University or journal template, numbering, references, equations, tables and figures, in Word or LaTeX.',
    deliverableSummary: 'Submission-ready Word or LaTeX source matching your guidelines.',
  },
  {
    id: 'guidance',
    number: '06',
    title: 'Topic, synopsis and viva guidance',
    shortTitle: 'Topic, synopsis & viva guidance',
    stuckPrompt: 'My viva is coming up.',
    description:
      'One-to-one sessions on research gap, synopsis and methodology, and a mock viva with questions from your own thesis.',
    deliverableSummary: 'Live 1-to-1 session notes and tailored thesis examiner questions.',
  },
];

export const SERVICE_BY_ID: Record<ServiceId, ServiceDefinition> = SERVICES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ServiceId, ServiceDefinition>,
);

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Tell us what you need.',
    detail: 'Share your stage, subject, approximate word count, service needed and target date.',
  },
  {
    number: '02',
    title: 'Get the scope and price in writing.',
    detail: 'We confirm exactly what is included, the fixed fee and the delivery date before any work begins.',
  },
  {
    number: '03',
    title: 'Receive the work with every change tracked.',
    detail: 'Every edit, calculation and formatting decision is marked visibly with the reason noted in the margin.',
  },
  {
    number: '04',
    title: 'Go through the changes and ask questions before you accept them.',
    detail: 'Nothing is silently overwritten. You review each change, ask why it was made and decide what stays.',
  },
];

export const WHAT_WE_DO_TEXT =
  'Edit, analyse, format, teach and explain. Track every change. Give you a written note of exactly what help was provided, so you can acknowledge it.';

export const WHAT_WE_DONT_DO_TEXT =
  'Write a thesis, paper or assignment for someone to submit as their own. Invent or alter data, results or references. Sell authorship. Promise acceptance or a similarity score. Disguise copied or AI-written text so that checking tools miss it.';

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will you write my thesis for me?',
    answer:
      'No. The research and the writing are yours. We edit, analyse, teach and explain.',
  },
  {
    question: 'Can you bring my similarity below 10%?',
    answer:
      "We fix real overlap and separate out matches caused by references and standard phrases. We don't promise a number. UGC's 2018 regulations treat similarity up to 10% as Level 0, with no penalty. Your university may set its own limit.",
  },
  {
    question: 'Is my work confidential?',
    answer:
      'Yes. Your files are used only for your project, never shared or resold, and deleted when you ask.',
  },
  {
    question: 'Should I tell my supervisor?',
    answer:
      "Check your university's rules. We give you a written note of what we did so you can acknowledge it.",
  },
  {
    question: 'Which subjects do you cover?',
    answer:
      'Mathematics, statistics, engineering, climate and environmental science, and other data-heavy work. In other fields we take editing and formatting.',
  },
  {
    question: 'How is the price decided?',
    answer:
      'By word count, service and deadline. You get a fixed written quote before work starts.',
  },
];

export const FOOTER_AFFILIATION_LINE =
  'Independent service. Not affiliated with any university, journal, publisher or similarity-checking company.';

export const HERO_MANUSCRIPT = {
  draft:
    'In this study we have studied the daily rainfall of monsoon over India from 1951 to 2020 and it was found that there is a significant increase in the extreme rainfall events which is due to climate change.',
  final:
    'This study examines daily monsoon rainfall over India from 1951 to 2020. Extreme rainfall events became more frequent over this period.',
  notes: [
    {
      id: 1,
      text: 'Two ideas, so two sentences.',
    },
    {
      id: 2,
      text: "'Significant' needs a test. Add the test and p-value, or leave the word out.",
    },
    {
      id: 3,
      text: 'The data show a trend, not its cause. Move climate change to the Discussion, with a citation.',
    },
  ],
};
