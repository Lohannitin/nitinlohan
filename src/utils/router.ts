import type { ServiceId } from '../siteConfig';

export type RoutePath =
  | '/'
  | '/services'
  | '/pricing'
  | '/about'
  | '/academic-integrity'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/refunds';

export const VALID_SERVICE_IDS: ServiceId[] = [
  'editing',
  'similarity',
  'analysis',
  'journal',
  'formatting',
  'guidance',
];

export function isServiceId(value: string | null | undefined): value is ServiceId {
  return Boolean(value && VALID_SERVICE_IDS.includes(value as ServiceId));
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

/** "/services" -> "/nitinlohan/services" when the site is served from "/nitinlohan/". */
export function addBase(path: string, base: string): string {
  return `${base.replace(/\/+$/, '')}${path}`;
}

/** "/nitinlohan/services" -> "/services" when the site is served from "/nitinlohan/". */
export function stripBase(pathname: string, base: string): string {
  const root = base.replace(/\/+$/, '');
  if (!root || (pathname !== root && !pathname.startsWith(`${root}/`))) return pathname;
  return pathname.slice(root.length) || '/';
}

export function parseServiceFromSearch(search: string): ServiceId | null {
  const params = new URLSearchParams(search);
  const candidate = params.get('service');
  return isServiceId(candidate) ? candidate : null;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export const PAGE_META: Record<RoutePath, PageMeta> = {
  '/': {
    title: 'LemmaScholar — Thesis & Paper Research Support in India',
    description:
      'Expert editing, data analysis, similarity report correction, journal submission and viva guidance for PhD scholars and master’s students in India. The research stays yours.',
    path: '/',
  },
  '/services': {
    title: 'Services — LemmaScholar',
    description:
      'Six research support services with illustrative examples: editing, similarity report correction, Python data analysis, journal selection, LaTeX formatting and viva guidance.',
    path: '/services',
  },
  '/pricing': {
    title: 'Pricing — LemmaScholar',
    description:
      'Fixed written quotes decided by word count, service and deadline. Review all six LemmaScholar services and request a quote on WhatsApp.',
    path: '/pricing',
  },
  '/about': {
    title: 'About — LemmaScholar',
    description:
      'In mathematics, a lemma is a smaller result that helps prove a bigger one. That is our job at LemmaScholar. The theorem is yours.',
    path: '/about',
  },
  '/academic-integrity': {
    title: 'Academic Integrity — LemmaScholar',
    description:
      'Clear boundaries on what LemmaScholar does and does not do: every change tracked, zero ghostwriting, zero data fabrication and a written acknowledgement note.',
    path: '/academic-integrity',
  },
  '/contact': {
    title: 'Contact & Get a Quote — LemmaScholar',
    description:
      'Request a fixed written quote for thesis editing, similarity correction, Python data analysis, formatting or viva guidance via WhatsApp or email.',
    path: '/contact',
  },
  '/privacy': {
    title: 'Privacy Policy — LemmaScholar',
    description:
      'How LemmaScholar handles your enquiry details and research files: confidential handling, zero data resale and deletion on request.',
    path: '/privacy',
  },
  '/terms': {
    title: 'Terms of Service — LemmaScholar',
    description:
      'Plain terms covering scope, written quotes, academic ownership, tracked deliverables and ethical boundaries at LemmaScholar.',
    path: '/terms',
  },
  '/refunds': {
    title: 'Refund Policy — LemmaScholar',
    description:
      'Plain refund and cancellation terms for editing, analysis, formatting and one-to-one guidance sessions at LemmaScholar.',
    path: '/refunds',
  },
};
