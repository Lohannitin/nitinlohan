import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isFilled,
  formatWhatsAppDisplay,
  buildWhatsAppUrl,
  buildMailtoUrl,
  listUnfilledConfigKeys,
} from './siteHelpers';
import type { ServicePricingConfig, SiteConfig } from '../siteConfig';

test('isFilled rejects FILL, lowercase fill, and blank strings', () => {
  assert.equal(isFilled('FILL'), false);
  assert.equal(isFilled(' fill '), false);
  assert.equal(isFilled(''), false);
  assert.equal(isFilled(undefined), false);
  assert.equal(isFilled('Bengaluru'), true);
  assert.equal(isFilled('919876543210'), true);
});

test('formatWhatsAppDisplay formats 12-digit Indian numbers cleanly', () => {
  assert.equal(formatWhatsAppDisplay('919876543210'), '+91 98765 43210');
  assert.equal(formatWhatsAppDisplay('91-98765-43210'), '+91 98765 43210');
});

test('buildWhatsAppUrl omits phone number when FILL and includes digits when filled', () => {
  const unfilledUrl = buildWhatsAppUrl('FILL', 'Hello LemmaScholar');
  assert.equal(unfilledUrl, 'https://wa.me/?text=Hello%20LemmaScholar');

  const filledUrl = buildWhatsAppUrl('919876543210', 'Hello LemmaScholar');
  assert.equal(filledUrl, 'https://wa.me/919876543210?text=Hello%20LemmaScholar');
});

test('buildMailtoUrl omits recipient when FILL and includes address when filled', () => {
  const unfilled = buildMailtoUrl('FILL', 'Quote', 'Body text');
  assert.equal(unfilled, 'mailto:?subject=Quote&body=Body%20text');

  const filled = buildMailtoUrl('desk@lemmascholar.in', 'Quote', 'Body text');
  assert.equal(filled, 'mailto:desk@lemmascholar.in?subject=Quote&body=Body%20text');
});

test('listUnfilledConfigKeys detects all FILL placeholders and skips filled values', () => {
  // A sample config, so filling in the real siteConfig does not break this test.
  const service: ServicePricingConfig = { startingPrice: 'FILL', deliveryTime: 'FILL' };
  const sample: SiteConfig = {
    brand: 'LemmaScholar',
    whatsapp: 'FILL',
    email: 'FILL',
    founderName: 'FILL',
    founderCredentials: 'FILL',
    city: 'FILL',
    gstin: 'FILL',
    services: {
      editing: service,
      similarity: service,
      analysis: service,
      journal: service,
      formatting: service,
      guidance: service,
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

  const keys = listUnfilledConfigKeys(sample);
  assert.ok(keys.includes('whatsapp'));
  assert.ok(keys.includes('email'));
  assert.ok(keys.includes('founderName'));
  assert.ok(keys.includes('founderCredentials'));
  assert.ok(keys.includes('city'));
  assert.ok(keys.includes('gstin'));
  assert.ok(keys.includes('services.editing.startingPrice'));
  assert.ok(keys.includes('policies.refundPeriodDays'));
  assert.ok(keys.includes('policies.fileRetentionDays'));

  const afterFilling = listUnfilledConfigKeys({ ...sample, whatsapp: '919876543210' });
  assert.equal(afterFilling.includes('whatsapp'), false);
  assert.ok(afterFilling.includes('email'));
});
