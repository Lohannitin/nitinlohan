import type { SiteConfig } from '../siteConfig';

export function isFilled(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.toUpperCase() !== 'FILL';
}

export function sanitizeWhatsAppDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatWhatsAppDisplay(raw: string): string {
  const digits = sanitizeWhatsAppDigits(raw);
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length > 0) {
    return `+${digits}`;
  }
  return '';
}

export function buildWhatsAppUrl(whatsappValue: string, message: string): string {
  const encoded = encodeURIComponent(message);
  if (isFilled(whatsappValue)) {
    const digits = sanitizeWhatsAppDigits(whatsappValue);
    if (digits.length > 0) {
      return `https://wa.me/${digits}?text=${encoded}`;
    }
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildMailtoUrl(emailValue: string, subject: string, body: string): string {
  const recipient = isFilled(emailValue) ? emailValue.trim() : '';
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${recipient}?${query}`;
}

export function listUnfilledConfigKeys(config: SiteConfig): string[] {
  const unfilled: string[] = [];

  const check = (key: string, val: string) => {
    if (!isFilled(val)) {
      unfilled.push(key);
    }
  };

  check('whatsapp', config.whatsapp);
  check('email', config.email);
  check('founderName', config.founderName);
  check('founderCredentials', config.founderCredentials);
  check('city', config.city);
  check('gstin', config.gstin);

  for (const [serviceId, pricing] of Object.entries(config.services)) {
    check(`services.${serviceId}.startingPrice`, pricing.startingPrice);
    check(`services.${serviceId}.deliveryTime`, pricing.deliveryTime);
  }

  for (const [policyKey, val] of Object.entries(config.policies)) {
    check(`policies.${policyKey}`, val);
  }

  return unfilled;
}
