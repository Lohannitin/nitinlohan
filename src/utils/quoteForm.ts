import type { ServiceId } from '../siteConfig';
import { SERVICE_BY_ID } from '../data/content';

export type ScholarStage = "Master's" | 'PhD' | 'Faculty' | 'Independent';

export const SCHOLAR_STAGES: ScholarStage[] = [
  "Master's",
  'PhD',
  'Faculty',
  'Independent',
];

export interface QuoteFormValues {
  name: string;
  whatsapp: string;
  email: string;
  stage: ScholarStage | '';
  subject: string;
  services: ServiceId[];
  wordCount: string;
  deadline: string;
  similarity: string;
  message: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

export function createInitialQuoteValues(preselectedService?: ServiceId | null): QuoteFormValues {
  return {
    name: '',
    whatsapp: '',
    email: '',
    stage: '',
    subject: '',
    services: preselectedService ? [preselectedService] : [],
    wordCount: '',
    deadline: '',
    similarity: '',
    message: '',
  };
}

/** Today in the visitor's own time zone, as YYYY-MM-DD like a date input gives. */
export function todayIsoDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function validateQuoteForm(
  values: QuoteFormValues,
  today = todayIsoDate(),
): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Enter your name.';
  }

  const phoneDigits = values.whatsapp.replace(/\D/g, '');
  if (!values.whatsapp.trim()) {
    errors.whatsapp = 'Enter your WhatsApp number.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.whatsapp = 'Enter a valid WhatsApp number (10 to 15 digits, e.g. 919876543210).';
  }

  const emailTrimmed = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailTrimmed) {
    errors.email = 'Enter your email address.';
  } else if (!emailPattern.test(emailTrimmed)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.stage) {
    errors.stage = 'Select your current academic stage.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Enter your subject or discipline.';
  }

  if (values.services.length === 0) {
    errors.services = 'Select at least one service.';
  }

  const wordCountTrimmed = values.wordCount.trim();
  const parsedWords = Number(wordCountTrimmed.replace(/,/g, ''));
  if (!wordCountTrimmed) {
    errors.wordCount = 'Enter the approximate word count.';
  } else if (!Number.isFinite(parsedWords) || parsedWords <= 0 || !Number.isInteger(parsedWords)) {
    errors.wordCount = 'Enter a whole number greater than zero (e.g. 8500).';
  }

  const deadlineTrimmed = values.deadline.trim();
  if (!deadlineTrimmed) {
    errors.deadline = 'Choose your target deadline.';
  } else if (deadlineTrimmed < today) {
    errors.deadline = 'This date has passed. Choose today or a later date.';
  }

  const similarityTrimmed = values.similarity.trim();
  if (similarityTrimmed !== '') {
    const parsedSim = Number(similarityTrimmed.replace(/%$/, ''));
    if (!Number.isFinite(parsedSim) || parsedSim < 0 || parsedSim > 100) {
      errors.similarity = 'Enter a percentage between 0 and 100, or leave blank.';
    }
  }

  if (!values.message.trim()) {
    errors.message = 'Add a short note about what you need help with.';
  }

  return errors;
}

export function buildQuoteMessage(values: QuoteFormValues, brandName = 'LemmaScholar'): string {
  const serviceNames = values.services
    .map((id) => SERVICE_BY_ID[id]?.title ?? id)
    .join(', ');

  const lines: string[] = [
    `Hello ${brandName}, I would like a quote.`,
    '',
    `Name: ${values.name.trim()}`,
    `WhatsApp: ${values.whatsapp.trim()}`,
    `Email: ${values.email.trim()}`,
    `Stage: ${values.stage}`,
    `Subject: ${values.subject.trim()}`,
    `Services needed: ${serviceNames}`,
    `Word count: ${values.wordCount.trim()}`,
    `Deadline: ${values.deadline.trim()}`,
  ];

  const simTrimmed = values.similarity.trim().replace(/%$/, '');
  if (simTrimmed !== '') {
    lines.push(`Current similarity: ${simTrimmed}%`);
  }

  lines.push(`Message: ${values.message.trim()}`);

  return lines.join('\n');
}

export function buildQuoteEmailSubject(values: QuoteFormValues, brandName = 'LemmaScholar'): string {
  const firstService = values.services[0]
    ? SERVICE_BY_ID[values.services[0]]?.shortTitle ?? values.services[0]
    : 'Research support';
  return `${brandName} quote request — ${firstService} (${values.name.trim()})`;
}
