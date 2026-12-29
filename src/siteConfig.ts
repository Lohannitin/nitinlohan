export type ServiceId =
  | 'editing'
  | 'similarity'
  | 'analysis'
  | 'journal'
  | 'formatting'
  | 'guidance';

export interface ServicePricingConfig {
  /** Starting price, e.g. "INR 3,500" or "FILL". When FILL, Pricing shows "Get a quote". */
  startingPrice: string;
  /** Usual delivery time, e.g. "3-5 working days" or "FILL". When FILL, hidden on site. */
  deliveryTime: string;
}

export interface SiteConfig {
  brand: string;
  /** Format: 91XXXXXXXXXX (digits only, with country code). Leave as FILL to hide direct number. */
  whatsapp: string;
  /** Contact email address. Leave as FILL to hide direct email display. */
  email: string;
  /** Founder full name. Set to FILL to hide the founder and photo on Home and About. */
  founderName: string;
  /** One-line academic credentials of the founder. Leave as FILL to hide. */
  founderCredentials: string;
  /** City in India. Leave as FILL to hide on site. */
  city: string;
  /** GSTIN if registered. Leave as FILL to hide on site. */
  gstin: string;
  /** Starting price and usual delivery time per service. */
  services: Record<ServiceId, ServicePricingConfig>;
  /** Business and legal policy decisions. Leave as FILL until decided. */
  policies: {
    /** Number of days within which a refund can be requested, e.g. "7 days" or "FILL". */
    refundPeriodDays: string;
    /** Number of follow-up revision rounds included, e.g. "1 round" or "FILL". */
    revisionRoundsIncluded: string;
    /** Window after delivery to ask follow-up questions or request revisions, e.g. "14 days" or "FILL". */
    revisionWindowDays: string;
    /** How long client files are kept before automatic deletion, e.g. "30 days after project completion" or "FILL". */
    fileRetentionDays: string;
    /** How long a written quote remains valid, e.g. "14 days" or "FILL". */
    quoteValidityDays: string;
    /** Notice period for cancelling a scheduled 1-to-1 session, e.g. "24 hours" or "FILL". */
    cancellationNoticeHours: string;
    /** Typical reply window for quote enquiries, e.g. "within 24 hours" or "FILL". */
    responseTimeHours: string;
    /** Courts / jurisdiction for Terms, e.g. "Bengaluru, Karnataka" or "FILL". */
    governingJurisdiction: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: 'LemmaScholar',
  whatsapp: '919692070005',
  email: 'lohannitin@gmail.com',
  founderName: 'Dr. Nitin Lohan',
  founderCredentials: 'Ph.D. in Applied Mathematics, Gautam Buddha University',
  city: 'FILL',
  gstin: 'FILL',
  services: {
    editing: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
    similarity: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
    analysis: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
    journal: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
    formatting: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
    guidance: {
      startingPrice: 'FILL',
      deliveryTime: 'FILL',
    },
  },
  policies: {
    refundPeriodDays: 'FILL',
    revisionRoundsIncluded: 'FILL',
    revisionWindowDays: 'FILL',
    fileRetentionDays: 'FILL',
    quoteValidityDays: 'FILL',
    cancellationNoticeHours: 'FILL',
    responseTimeHours: 'FILL',
    governingJurisdiction: 'FILL',
  },
};
